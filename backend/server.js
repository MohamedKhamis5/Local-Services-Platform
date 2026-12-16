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
    password.length < 8
  )
    fail(400, "تحقق من البيانات");
  if (typeof email !== "string" || !email.includes("@"))
    fail(400, "أدخل بريدًا صحيحًا");
  if (
    await userModel
      .exists({ email: email.trim() })
      .collation({ locale: "en", strength: 2 })
  )
    fail(409, "البريد مستخدم بالفعل");
  const user = await userModel.create({
    fname,
    lname,
    phone,
    city,
    address: req.body.address,
    email: typeof email === "string" ? email.trim() : undefined,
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
    (await userModel
      .findOne({ email: email.trim() })
      .collation({ locale: "en", strength: 2 })
      .select("+password"));
  if (
    !user ||
    typeof password !== "string" ||
    !(await bcrypt.compare(password, user.password))
  )
    fail(401, "تأكد من البريد وكلمة المرور");
  if (user.accountState === "suspended") fail(403, "الحساب موقوف");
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
  if (q.user?.accountState === "suspended") fail(403, "الحساب موقوف");
  if (!q.user) fail(401, "سجل الدخول");
  if (["worker", "freeelancer", "freelancer"].includes(q.user.role))
    q.user.role = "provider";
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
app.get("/api/getusers", auth, admin, async (q, r) => {
  const users = await userModel.find();
  const jobs = await Booking.find({
    status: "completed",
    paymentStatus: "paid",
  });
  r.json({
    users: users.map((u) => ({
      ...u.toJSON(),
      role: providerRoles.includes(u.role) ? "provider" : u.role,
      balance: jobs
        .filter((b) => b.providerId.equals(u._id))
        .reduce((sum, b) => sum + b.price, 0),
    })),
  });
});
app.post(
  "/api/services/post",
  auth,
  customer,
  uploader.fields([
    { name: "image", maxCount: 1 },
    { name: "images", maxCount: 8 },
  ]),
  async (q, r) => {
    const images = [...(q.files?.image || []), ...(q.files?.images || [])].map(
      (f) => "/uploads/" + f.filename,
    );
    if (
      !Number.isFinite(Date.parse(q.body.date + "T" + q.body.time)) ||
      Date.parse(q.body.date + "T" + q.body.time) <= Date.now()
    )
      fail(400, "اختر موعدًا قادمًا");
    if (!(Number(q.body.budget) > 0)) fail(400, "أدخل ميزانية صحيحة");
    const service = await serviceModel.create({
      ...pick(
        q.body,
        "title category description budget date time location isPublished",
      ),
      image: images[0] || null,
      images,
      requesterId: q.user.id,
    });
    r.json({ service });
  },
);
app.get("/api/services/get", auth, provider, async (q, r) =>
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
    (q.user.role !== "provider" || s.isPublished === false) &&
    s.requesterId !== q.user.id &&
    q.user.role !== "admin"
  )
    fail(403);
  r.json(s);
});
app.use("/api/offers", auth);
app.post("/api/offers", provider, uploader.array("image", 8), async (q, r) =>
  r.status(201).json(
    await transaction(async (session) => {
      const { serviceId } = q.body;
      if (!q.user.profession) fail(403, "أكمل الملف المهني أولا");
      if (
        q.body.date &&
        q.body.time &&
        Date.parse(String(q.body.date).slice(0, 10) + "T" + q.body.time) <=
          Date.now()
      )
        fail(400, "حدد موعدًا قادمًا");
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
      if (
        await Offer.exists({
          serviceId: s.id,
          providerId: q.user.id,
          status: "pending",
        }).session(session)
      )
        fail(409, "لديك عرض قيد الانتظار");
      return new Offer({
        images: q.files?.map((file) => image({ file })),
        ...pick(
          q.body,
          "price message warrantyDays duration invoice labor parts",
        ),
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
        if (
          accept &&
          !(await userModel
            .exists({
              _id: o.providerId,
              role: { $in: providerRoles },
              accountState: { $ne: "suspended" },
            })
            .session(session))
        )
          fail(409, "المهني غير متاح");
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
        const date = q.body?.visitDate || o.date || s.date;
        const time = q.body?.visitTime || o.time || s.time;
        if (q.body?.visitDate && !(Date.parse(date + "T" + time) > Date.now()))
          fail(400, "اختر موعداً قادماً");
        return new Booking({
          ...pick(o, "price serviceId providerId"),
          date,
          time,
          location: q.body?.location || s.location,
          notes: q.body?.notes,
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
  const clients = await userModel
    .find({ _id: { $in: bookings.map((b) => b.customerId) } })
    .select("fname lname phone");
  const reviews = await Review.find({ customerId: q.user.id });
  r.json(
    bookings.map((b) => ({
      ...b.toJSON(),
      customer: clients.find((c) => c._id.equals(b.customerId)),
      reviewed: reviews.some((x) => String(x.bookingId) === String(b._id)),
    })),
  );
});
for (const action of ["pay", "receive", "complete", "cancel"]) {
  app.patch("/api/bookings/:id/" + action, async (q, r) =>
    r.json(
      await transaction(async (session) => {
        const b = required(
          await Booking.findById(q.params.id).session(session),
        );
        const owner = String(b.customerId) === q.user.id,
          pro = String(b.providerId) === q.user.id;
        if (
          action === "receive"
            ? !pro
            : action === "cancel"
              ? !(owner || pro)
              : !owner
        )
          fail(403);
        if (b.status !== "confirmed") fail(409, "الحجز غير نشط");
        if (action === "pay" && b.paymentStatus === "pending")
          b.paymentStatus = "reported";
        else if (action === "receive" && b.paymentStatus === "reported")
          b.paymentStatus = "paid";
        else if (
          (action === "complete" && b.paymentStatus === "paid") ||
          (action === "cancel" && b.paymentStatus === "pending")
        ) {
          b.status = action === "complete" ? "completed" : "cancelled";
          await serviceModel.updateOne(
            { _id: b.serviceId, status: "booked" },
            { status: action === "complete" ? "completed" : "open" },
            { session },
          );
        } else fail(409, "راجع حالة الدفع");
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
    "fname lname phone city address" +
    (q.user.role === "provider"
      ? " available profession serviceArea experienceYears bio"
      : "");
  r.json(
    await userModel.findByIdAndUpdate(
      q.user.id,
      { $set: pick(q.body, fields) },
      { runValidators: true, returnDocument: "after" },
    ),
  );
});
// Customer views share the same services, offers and bookings as the provider dashboard.
async function customerOrders(customerId, id) {
  const jobs = await serviceModel
    .find({ requesterId: customerId, ...(id ? { _id: id } : {}) })
    .sort("-createdAt")
    .lean();
  const ids = jobs.map((s) => s._id);
  const [offers, reviews, bookings] = await Promise.all([
    Offer.find({ serviceId: { $in: ids }, status: { $ne: "rejected" } })
      .populate("providerId", "fname lname profession")
      .lean(),
    Review.find({ customerId }).lean(),
    Booking.find({
      customerId,
      status: { $ne: "cancelled" },
      serviceId: { $in: ids },
    }).lean(),
  ]);
  return jobs.map((s) => {
    const booking = bookings.find((b) => String(b.serviceId) === String(s._id));
    const review = reviews.find(
      (v) => String(v.bookingId) === String(booking?._id),
    );
    const list = offers
      .filter(
        (o) =>
          String(o.serviceId) === String(s._id) &&
          (o.status === "pending" ||
            String(o._id) === String(booking?.offerId)),
      )
      .map((o) => ({
        ...o,
        serviceTitle: s.title,
        craftsmanName:
          [o.providerId?.fname, o.providerId?.lname].join(" ").trim() || "مهني",
        craftsmanSpecialty: o.providerId?.profession,
      }));
    const accepted = list.find((o) => o.status === "accepted");
    const prices = list.map((o) => o.price);
    return {
      ...s,
      bookingId: booking?._id,
      rating: review?.rating,
      reviewComment: review?.comment,
      images: s.images?.length ? s.images : s.image ? [s.image] : [],
      status: { quoted: "open", booked: "scheduled" }[s.status] || s.status,
      offers: list,
      offersCount: list.length,
      acceptedOfferId: accepted?._id,
      technicianName: accepted?.craftsmanName,
      finalPrice: accepted?.price,
      minOfferPrice: prices.length ? Math.min(...prices) : 0,
      maxOfferPrice: prices.length ? Math.max(...prices) : 0,
      avgOfferPrice: prices.length
        ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
        : 0,
    };
  });
}
app.get("/api/dashboard/customer", auth, customer, async (q, r) => {
  const orders = await customerOrders(q.user.id);
  const activeRequests = orders.filter((o) =>
    ["open", "scheduled"].includes(o.status),
  );
  const pendingOffers = activeRequests.flatMap((o) =>
    o.offers.filter((f) => f.status === "pending"),
  );
  r.json({
    activeRequests,
    pendingOffers,
    stats: {
      activeCount: activeRequests.length,
      completedCount: orders.filter((o) => o.status === "completed").length,
      lowestOfferPrice: pendingOffers.length
        ? Math.min(...pendingOffers.map((o) => o.price))
        : 0,
      totalSpent: orders
        .filter((o) => o.status === "completed")
        .reduce((sum, o) => sum + (o.finalPrice || 0), 0),
      pendingOffersCount: pendingOffers.length,
      inProgressCount: orders.filter((o) => o.status === "scheduled").length,
    },
  });
});
app.get("/api/orders/my", auth, customer, async (q, r) =>
  r.json({ orders: await customerOrders(q.user.id) }),
);
app.get("/api/orders/:id", auth, customer, async (q, r) => {
  const order = required((await customerOrders(q.user.id, q.params.id))[0]);
  r.json({ order, offers: order.offers });
});
app.patch("/api/orders/:id/cancel", auth, customer, async (q, r) => {
  const order = await serviceModel.findOneAndUpdate(
    {
      _id: q.params.id,
      requesterId: q.user.id,
      status: { $in: ["open", "quoted"] },
    },
    { status: "cancelled" },
    { new: true },
  );
  if (!order) fail(409, "راجع حالة الحجز من صفحة الحجوزات والدفع");
  r.json({ order });
});
app.patch("/api/orders/:id/rate", auth, customer, async (q, r) => {
  const b = required(
    await Booking.findOne({
      serviceId: q.params.id,
      customerId: q.user.id,
      status: "completed",
    }),
  );
  r.json(
    await Review.create({
      bookingId: b.id,
      providerId: b.providerId,
      customerId: q.user.id,
      rating: q.body.rating,
      comment: q.body.reviewComment,
    }),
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
  const providers = users.filter((u) => providerRoles.includes(u.role));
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
app.patch(
  "/api/admin/users/:id",
  (q, r, next) => {
    if (
      q.user._id.equals(q.params.id) &&
      q.body.role &&
      q.body.role !== "admin"
    )
      fail(403, "لا يمكنك إزالة صلاحياتك");
    next();
  },
  async (q, r) =>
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
  if (await Booking.exists({ ...parties(q.params.id), status: "confirmed" }))
    fail(409, "الحساب مرتبط بحجز نشط");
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
const { Message } = require("./db/db");
const providerRoles = ["provider", "worker", "freeelancer", "freelancer"];
const publicFields =
  "fname lname city profession bio experienceYears serviceArea available verified";
const visible = {
  profession: { $exists: true, $nin: [null, ""] },
  role: { $in: providerRoles },
  accountState: { $ne: "suspended" },
};
app.get("/api/providers", async (q, r) => {
  const [people, services, reviews] = await Promise.all([
    userModel.find(visible).select(publicFields).lean(),
    FixedService.find({ isActive: true }),
    Review.find().select("providerId rating"),
  ]);
  r.json(
    people.map((p) => {
      const list = reviews.filter((x) => x.providerId.equals(p._id));
      return {
        ...p,
        services: services.filter((x) => x.providerId.equals(p._id)),
        rating: list.length
          ? list.reduce((a, x) => a + x.rating, 0) / list.length
          : null,
      };
    }),
  );
});
app.get("/api/providers/:id", async (q, r) => {
  const user = required(
    await userModel
      .findOne({ ...visible, _id: q.params.id })
      .select(publicFields),
  );
  r.json({
    user,
    services: await FixedService.find({ providerId: user.id, isActive: true }),
    projects: await PortfolioItem.find({ providerId: user.id }).sort(
      "-createdAt",
    ),
  });
});
app.post("/api/catalog/:id/book", auth, customer, async (q, r) =>
  r.status(201).json(
    await transaction(async (session) => {
      const f = required(
        await FixedService.findOne({
          _id: q.params.id,
          isActive: true,
        }).session(session),
      );
      required(
        await userModel
          .exists({ ...visible, _id: f.providerId, available: { $ne: false } })
          .session(session),
      );
      const { date, time, location } = q.body;
      if (
        !location?.trim() ||
        !Number.isFinite(Date.parse(date + "T" + time)) ||
        Date.parse(date + "T" + time) <= Date.now()
      )
        fail(400, "اختر موعدًا قادمًا وعنوانًا صحيحًا");
      const job = await new serviceModel({
        title: f.title,
        category: f.category,
        description: f.description || f.title,
        budget: f.price,
        date,
        time,
        location,
        isPublished: false,
        status: "booked",
        requesterId: q.user.id,
      }).save({ session });
      const terms = {
        serviceId: job.id,
        providerId: f.providerId,
        price: f.price,
        date,
        time,
      };
      const offer = await new Offer({
        ...terms,
        warrantyDays: f.warranty || 0,
        status: "accepted",
      }).save({ session });
      return new Booking({
        ...terms,
        fixedId: f.id,
        offerId: offer.id,
        customerId: q.user.id,
      }).save({ session });
    }),
  ),
);
app.get("/api/messages", auth, async (q, r) =>
  r.json(
    await Message.find({
      $or: [{ sender: q.user.id }, { recipient: q.user.id }],
    })
      .sort("-createdAt")
      .populate("sender recipient", "fname lname")
      .populate("serviceId", "title"),
  ),
);
app.post("/api/messages", auth, async (q, r) => {
  const job = required(await serviceModel.findById(q.body.serviceId));
  let recipient = job.requesterId;
  if (q.user.id === recipient) {
    recipient = String(q.body.recipient);
    required(
      await Message.exists({
        sender: recipient,
        recipient: q.user.id,
        serviceId: job.id,
      }),
    );
  } else if (
    q.user.role !== "provider" ||
    (!job.isPublished &&
      !(await Booking.exists({ serviceId: job.id, providerId: q.user.id })))
  )
    fail(403);
  r.status(201).json(
    await Message.create({
      sender: q.user.id,
      recipient,
      serviceId: job.id,
      text: q.body.text,
    }),
  );
});
app.post("/api/admin/users", async (q, r) => {
  const { password, email } = q.body;
  if (
    typeof password !== "string" ||
    password.length < 8 ||
    typeof email !== "string"
  )
    fail(400, "راجع البريد وكلمة المرور");
  r.status(201).json(
    await userModel.create({
      ...pick(q.body, "fname lname phone city role bdate"),
      email: email.trim(),
      password: await bcrypt.hash(password, 10),
    }),
  );
});
app.patch("/api/admin/users/:id/state", async (q, r) => {
  if (q.user._id.equals(q.params.id)) fail(403);
  const change = {
    suspend: { accountState: "suspended" },
    unban: { accountState: "active" },
    penalize: { accountState: "warning" },
    approve: { verified: true },
    reject: { verified: false, accountState: "suspended" },
  }[q.body.action];
  if (!change) fail(400);
  r.json(
    required(
      await userModel.findByIdAndUpdate(
        q.params.id,
        { $set: change },
        { returnDocument: "after" },
      ),
    ),
  );
});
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
    app.listen(
      process.env.PORT || 3000,

      () => console.log("Maharty ready"),
    ),
  )
  .catch(() => {
    console.error("MongoDB connection failed. Check MONGO_URI");
    process.exit(1);
  });
