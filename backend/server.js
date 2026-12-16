const express = require("express");
const app = express();
const { conn, userModel, serviceModel } = require("./db/db");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const multer = require("multer");
const path = require("path");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("json replacer", (key, value) =>
  key === "password" ? undefined : value,
);
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const uploads = path.join(__dirname, "uploads");
require("fs").mkdirSync(uploads, { recursive: true });
app.use(
  "/uploads",
  express.static(uploads, {
    setHeaders: (r) => r.set("X-Content-Type-Options", "nosniff"),
  }),
);
const uploader = multer({
  storage: multer.diskStorage({
    destination: uploads,
    filename: (q, f, cb) => {
      const ext = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
      }[f.mimetype];
      if (!ext) return cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE"));
      cb(null, crypto.randomUUID() + "." + ext);
    },
  }),
  limits: { fileSize: 5242880 },
});
const upload = uploader.single("image");
const image = (q) => (q.file ? "/uploads/" + q.file.filename : null);
const fail = (status, message = "غير مسموح") => {
  throw Object.assign(new Error(message), { httpCode: status });
};
const pick = (body, keys) =>
  Object.fromEntries(
    keys
      .split(" ")
      .filter((k) => body[k] !== undefined)
      .map((k) => [k, body[k]]),
  );
app.post("/api/user/register", async (req, res) => {
  const { fname, lname, phone, city, email, bdate, password, role } = req.body;
  if (
    !["provider", "customer"].includes(role ?? "customer") ||
    typeof password !== "string" ||
    !password
  )
    fail(400, "تحقق من البيانات");
  const user = await userModel.create({
    fname,
    lname,
    phone,
    city,
    email,
    bdate,
    password: await bcrypt.hash(password, 10),
    role,
  });
  res.status(201).json({ user });
});
app.post("/api/user/login", async (q, r) => {
  const { email, password } = q.body;
  const user =
    typeof email === "string" &&
    (await userModel.findOne({ email }).select("+password"));
  if (
    !user ||
    typeof password !== "string" ||
    !(await bcrypt.compare(password, user.password))
  )
    fail(401, "تأكد من البريد وكلمة المرور");
  r.cookie(
    "token",
    jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" }),
    { httpOnly: true, sameSite: "lax", maxAge: 86400000 },
  ).json({ message: "تم تسجيل الدخول" });
});
async function auth(q, r, next) {
  let id;
  try {
    id = jwt.verify(q.cookies.token, process.env.JWT_SECRET).id;
  } catch {
    fail(401, "سجل الدخول");
  }
  q.user = await userModel.findById(id);
  if (!q.user) fail(401, "سجل الدخول");
  next();
}
const role = (name) => (q, r, next) => {
  if (q.user.role !== name) fail(403);
  next();
};
const admin = role("admin"),
  provider = role("provider"),
  customer = role("customer");
app.get(
  "/api/me",
  (q, r, next) =>
    !q.cookies.token && q.query.optional === "1"
      ? r.json({ isAuth: false })
      : next(),
  auth,
  (q, r) => r.json({ user: q.user, isAuth: true }),
);
app.get("/api/user/logout", (q, r) =>
  r.clearCookie("token").json({ message: "تم الخروج" }),
);
app.get("/api/getusers", auth, admin, async (q, r) =>
  r.json({ users: await userModel.find() }),
);
app.post("/api/services/post", auth, customer, upload, async (q, r) => {
  if (!(Number(q.body.budget) > 0)) fail(400, "أدخل ميزانية صحيحة");
  const service = await serviceModel.create({
    ...pick(
      q.body,
      "title category description budget date time location isPublished",
    ),
    image: image(q),
    requesterId: q.user.id,
  });
  r.json({ service });
});
app.get("/api/services/get", async (q, r) =>
  r.json({
    services: await withCounts(
      serviceModel
        .find({
          ...(q.query.status
            ? { status: { $in: String(q.query.status).split(",") } }
            : {}),
          isPublished: { $ne: false },
        })
        .sort("-createdAt"),
    ),
  }),
);
app.get("/api/services/getbyuser/:id", auth, async (q, r) => {
  if (q.user.id !== q.params.id && q.user.role !== "admin") fail(403);
  r.json({
    services: await serviceModel
      .find({ requesterId: q.params.id })
      .sort("-createdAt"),
  });
});

const { Offer, Booking } = require("./db/db");
const required = (value) => value || fail(404, "غير موجود");
const transaction = (fn) => require("mongoose").connection.transaction(fn);
async function withCounts(query) {
  const services = await query.lean();
  const offers = await Offer.find({
    serviceId: { $in: services.map((s) => s._id) },
    status: "pending",
  }).select("serviceId");
  const counts = {};
  for (const o of offers) counts[o.serviceId] = (counts[o.serviceId] || 0) + 1;
  return services.map((s) => ({ ...s, offersCount: counts[s._id] || 0 }));
}
const available = ["open", "quoted"];
app.get("/api/services/:id", auth, async (q, r) => {
  const s = required(await serviceModel.findById(q.params.id));
  if (
    s.isPublished === false &&
    s.requesterId !== q.user.id &&
    q.user.role !== "admin"
  )
    fail(403);
  r.json(s);
});
app.use("/api/offers", auth);
app.post("/api/offers", provider, async (q, r) =>
  r.status(201).json(
    await transaction(async (session) => {
      const { serviceId } = q.body;
      const s = await serviceModel.findOneAndUpdate(
        {
          _id: String(serviceId),
          status: { $in: available },
          isPublished: { $ne: false },
        },
        { $set: { status: "quoted" } },
        { session },
      );
      if (!s || s.requesterId === q.user.id) fail(409, "الطلب غير متاح");
      return new Offer({
        ...pick(q.body, "price message warrantyDays"),
        serviceId: s.id,
        providerId: q.user.id,
        date: q.body.date || s.date,
        time: q.body.time || s.time,
      }).save({ session });
    }),
  ),
);
app.get("/api/offers/service/:serviceId", async (q, r) => {
  const s = required(await serviceModel.findById(q.params.serviceId));
  if (s.requesterId !== q.user.id && q.user.role !== "admin") fail(403);
  r.json(
    await Offer.find({ serviceId: s.id }).populate(
      "providerId",
      "fname lname phone",
    ),
  );
});
app.get("/api/offers/mine", provider, async (q, r) =>
  r.json(await Offer.find({ providerId: q.user.id })),
);
for (const action of ["accept", "reject"]) {
  app.patch("/api/offers/:id/" + action, customer, async (q, r) =>
    r.json(
      await transaction(async (session) => {
        const o = required(await Offer.findById(q.params.id).session(session));
        const s = required(
          await serviceModel.findById(o.serviceId).session(session),
        );
        if (s.requesterId !== q.user.id) fail(403);
        if (o.status !== "pending" || s.status !== "quoted")
          fail(409, "العرض غير متاح");
        const accept = action === "accept";
        o.status = accept ? "accepted" : "rejected";
        await o.save({ session });
        const pending = { serviceId: s.id, status: "pending" };
        if (!accept) {
          if (!(await Offer.exists(pending).session(session)))
            await serviceModel.updateOne(
              { _id: s.id },
              { status: "open" },
              { session },
            );
          return o;
        }
        await Offer.updateMany(pending, { status: "rejected" }, { session });
        await serviceModel.updateOne(
          { _id: s.id },
          { status: "booked" },
          { session },
        );
        return new Booking({
          ...pick(o, "price date time serviceId providerId"),
          customerId: q.user.id,
          offerId: o.id,
        }).save({ session });
      }),
    ),
  );
}
app.use("/api/bookings", auth);
const parties = (id) => ({ $or: [{ customerId: id }, { providerId: id }] });
app.get("/api/bookings/mine", async (q, r) => {
  const bookings = await Booking.find(parties(q.user.id))
    .sort("-createdAt")
    .populate("providerId", "fname lname phone")
    .populate("serviceId", "title location");
  const reviews = await Review.find({ customerId: q.user.id });
  r.json(
    bookings.map((b) => ({
      ...b.toJSON(),
      reviewed: reviews.some((x) => String(x.bookingId) === String(b._id)),
    })),
  );
});
for (const action of ["pay", "complete", "cancel"]) {
  app.patch("/api/bookings/:id/" + action, async (q, r) =>
    r.json(
      await transaction(async (session) => {
        const b = required(
          await Booking.findById(q.params.id).session(session),
        );
        if (
          String(b.customerId) !== q.user.id &&
          (action !== "cancel" || String(b.providerId) !== q.user.id)
        )
          fail(403);
        if (b.status !== "confirmed") fail(409, "الحجز غير نشط");
        if (action === "pay") b.paymentStatus = "paid";
        else {
          b.status = action === "complete" ? "completed" : "cancelled";
          await serviceModel.updateOne(
            { _id: b.serviceId, status: "booked" },
            { status: action === "complete" ? "completed" : "open" },
            { session },
          );
        }
        return b.save({ session });
      }),
    ),
  );
}

const { FixedService, PortfolioItem } = require("./db/db");
for (const [path, Model, fields] of [
  [
    "/api/fixed-services",
    FixedService,
    "price isActive duration warranty includes",
  ],
  ["/api/portfolio", PortfolioItem, "location beforeAfter"],
]) {
  app.use(path, auth, provider);
  const own = (q) => ({ _id: q.params.id, providerId: q.user.id });
  const data = (q) => pick(q.body, "title category description " + fields);
  app.get([path, path + "/mine"], async (q, r) =>
    r.json(await Model.find({ providerId: q.user.id }).sort("-createdAt")),
  );
  app.post(
    path,
    ...(Model === PortfolioItem ? [uploader.array("image", 8)] : []),
    async (q, r) => {
      const images = q.files?.map((f) => image({ file: f }));
      if (Model === PortfolioItem && !images?.length) fail(400, "أضف صورة");
      r.status(201).json(
        await Model.create({
          ...data(q),
          providerId: q.user.id,
          image: images?.[0],
          images,
        }),
      );
    },
  );
  app.patch(path + "/:id", async (q, r) =>
    r.json(
      required(
        await Model.findOneAndUpdate(
          own(q),
          { $set: data(q) },
          { returnDocument: "after", runValidators: true },
        ),
      ),
    ),
  );
  app.delete(path + "/:id", async (q, r) =>
    r.json(required(await Model.findOneAndDelete(own(q)))),
  );
}

const { Review } = require("./db/db");
app.patch("/api/user/profile", auth, async (q, r) => {
  const fields =
    "fname lname phone city" +
    (q.user.role === "provider"
      ? " profession serviceArea experienceYears bio"
      : "");
  r.json(
    await userModel.findByIdAndUpdate(
      q.user.id,
      { $set: pick(q.body, fields) },
      { runValidators: true, returnDocument: "after" },
    ),
  );
});
app.post("/api/reviews", auth, customer, async (q, r) => {
  const b = required(await Booking.findById(q.body.bookingId));
  if (String(b.customerId) !== q.user.id || b.status !== "completed") fail(403);
  r.status(201).json(
    await Review.create({
      ...pick(q.body, "rating comment"),
      bookingId: b.id,
      providerId: b.providerId,
      customerId: q.user.id,
    }),
  );
});
app.get("/api/reviews/provider/:id", async (q, r) => {
  const reviews = await Review.find({ providerId: q.params.id }).select(
    "rating comment createdAt",
  );
  r.json({
    reviews,
    average: reviews.length
      ? reviews.reduce((a, x) => a + x.rating, 0) / reviews.length
      : 0,
  });
});

const { Dispute } = require("./db/db");
app.use("/api/admin", auth, admin);
app.get("/api/admin/stats", async (q, r) => {
  const [users, jobs, bookings, reviews] = await Promise.all([
    userModel.find().select("fname lname role createdAt"),
    serviceModel.find().sort("-createdAt"),
    Booking.find(),
    Review.find(),
  ]);
  const paid = bookings.filter((b) => b.paymentStatus === "paid");
  const sum = (list) => list.reduce((a, b) => a + b.price, 0);
  const providers = users.filter((u) => u.role === "provider");
  const counts = Object.fromEntries(
    ["open", "quoted", "booked", "completed", "cancelled"].map((k) => [
      k,
      jobs.filter((s) => s.status === k).length,
    ]),
  );
  const days = [7, 30, 90].includes(Number(q.query.days))
    ? Number(q.query.days)
    : 30;
  const step = (days * 86400000) / 7;
  const from = Date.now() - 7 * step;
  const bins = Array.from({ length: 7 }, (_, i) => from + i * step);
  const series = (items, calc = (a) => a.length) =>
    bins.map((d) =>
      calc(items.filter((x) => x.createdAt >= d && x.createdAt < d + step)),
    );
  const names = new Map(users.map((u) => [u.id, u.fname + " " + u.lname]));
  const byJob = new Map(
    bookings
      .filter((b) => b.status !== "cancelled")
      .map((b) => [String(b.serviceId), b]),
  );
  const labels = {
    open: "مفتوح",
    quoted: "وصلته عروض",
    booked: "محجوز",
    completed: "مكتمل",
    cancelled: "ملغي",
  };
  r.json({
    totalUsers: users.length,
    providers: providers.length,
    servicesByStatus: counts,
    bookings: bookings.length,
    revenue: sum(paid),
    currency: "ج.م",
    stats: {
      users: {
        total: users.length,
        pros: providers.length,
        clients: users.filter((u) => u.role === "customer").length,
      },
      orders: {
        active: counts.booked + counts.open + counts.quoted,
        inProgress: counts.booked,
        negotiating: counts.quoted,
        waiting: counts.open,
      },
      revenue: {
        total: sum(paid),
        escrow: sum(paid.filter((b) => b.status === "confirmed")),
      },
      satisfaction: {
        rating: reviews.length
          ? (
              reviews.reduce((a, b) => a + b.rating, 0) / reviews.length
            ).toFixed(1)
          : 0,
        rate: reviews.length
          ? Math.round(
              (100 * reviews.filter((x) => x.rating >= 4).length) /
                reviews.length,
            )
          : 0,
      },
    },
    chart: {
      labels: bins.map((d) => new Date(d).toISOString().slice(5, 10)),
      series: {
        revenue: series(paid, sum),
        orders: series(jobs),
        pros: series(providers),
      },
    },
    services: Object.entries(counts)
      .filter(([, n]) => n)
      .map(([k, n]) => ({
        name: labels[k] + " (" + n + ")",
        percent: Math.round((100 * n) / jobs.length),
      })),
    totalOrders: jobs.length,
    orders: jobs.map((s) => {
      const b = byJob.get(s.id);
      return {
        id: s.id,
        client: names.get(s.requesterId) || "—",
        pro: names.get(String(b?.providerId)) || "—",
        job: s.title,
        status: labels[s.status],
        price: b?.price || s.budget,
        note: s.description,
      };
    }),
  });
});
app.patch("/api/admin/users/:id", async (q, r) =>
  r.json(
    required(
      await userModel.findByIdAndUpdate(
        q.params.id,
        { $set: pick(q.body, "fname lname phone city role") },
        { returnDocument: "after", runValidators: true },
      ),
    ),
  ),
);
app.delete("/api/admin/users/:id", async (q, r) => {
  if (q.user._id.equals(q.params.id)) fail(403, "لا يمكنك حذف حسابك");
  r.json(required(await userModel.findByIdAndDelete(q.params.id)));
});
app.use("/api/disputes", auth);
app.post("/api/disputes", async (q, r) => {
  const b = required(
    await Booking.findOne({
      _id: String(q.body.bookingId),
      ...parties(q.user.id),
    }),
  );
  r.status(201).json(
    await Dispute.create({
      bookingId: b.id,
      raisedBy: q.user.id,
      reason: q.body.reason,
    }),
  );
});
app.get("/api/disputes", admin, async (q, r) =>
  r.json(
    await Dispute.find().populate("raisedBy", "fname lname").sort("-createdAt"),
  ),
);
app.patch("/api/disputes/:id/resolve", admin, async (q, r) =>
  r.json(
    required(
      await Dispute.findByIdAndUpdate(
        q.params.id,
        { status: "resolved" },
        { returnDocument: "after" },
      ),
    ),
  ),
);
// routes
app.use((e, q, r, next) => {
  const duplicate = e.code === 11000;
  const status =
    e.httpCode ||
    (duplicate
      ? 409
      : ["ValidationError", "CastError", "MulterError", "SyntaxError"].includes(
            e.name,
          )
        ? 400
        : 500);
  r.status(status).json({
    message: e.httpCode
      ? e.message
      : duplicate
        ? q.path.includes("register")
          ? "البريد مستخدم بالفعل"
          : "البيانات مسجلة بالفعل"
        : status === 400
          ? "تحقق من الحقول وصيغة الصورة وحجمها (٥ ميجا كحد أقصى)"
          : "تعذر تنفيذ العملية",
  });
});
conn()
  .then(() =>
    app.listen(process.env.PORT || 3000, () => console.log("Maharty ready")),
  )
  .catch(() => {
    console.error("MongoDB connection failed. Check MONGO_URI");
    process.exit(1);
  });
