require("dotenv").config();
const express = require("express");
const app = express();
const { conn, userModel, serviceModel, offerModel } = require("./db/db");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "SECRET";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads");
}

app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "./uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

// ================= MIDDLEWARE =================
const authmiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(401)
        .json({ message: "No Token You Are Not Authenticated" });
    }
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// ================= AUTH =================
app.post("/api/user/register", async (req, res) => {
  const { fname, lname, phone, city, email, bdate, password, role } = req.body;
  try {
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
    return res.status(201).json({ message: "User Created !", user });
  } catch (err) {
    if (err.code == 11000) {
      return res.status(401).json({ message: "email used before" });
    }
    return res.status(500).json({ message: err.message });
  }
});

app.post("/api/user/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) return res.status(404).json({ message: "email not found" });

  try {
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Password not match please enter right password" });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res
      .status(200)
      .json({ message: "Signed In Succefully cookie created" });
  } catch (err) {
    return res.status(500).json({ message: "internal server error" });
  }
});

app.get("/api/me", authmiddleware, async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "user not found" });
    res
      .status(200)
      .json({ user, message: "User is authenticated", isAuth: true });
  } catch (err) {
    return res.status(500).json({ message: "internal server error" });
  }
});

app.get("/api/getusers", authmiddleware, async (req, res) => {
  try {
    const currentUser = await userModel.findById(req.user.id);
    if (!currentUser || currentUser.role !== "admin") {
      return res.status(403).json({ message: "غير مصرح لك بعرض المستخدمين" });
    }
    const users = await userModel.find().select("-password");
    return res.status(200).json({ users });
  } catch (err) {
    return res.status(500).json({ message: "problem in getting users" });
  }
});

app.get("/api/user/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res.status(200).json({ message: "Logged out successfully" });
});

// ================= SERVICES =================
app.post(
  "/api/services/post",
  authmiddleware,
  upload.array("images", 3),
  async (req, res) => {
    const {
      title,
      category,
      description,
      budget,
      date,
      time,
      location,
      notes,
      isPublished,
      isUrgent,
    } = req.body;

    const files = req.files
      ? req.files.map((f) => f.path.replace(/\\/g, "/"))
      : [];

    try {
      const service = await serviceModel.create({
        requesterId: String(req.user.id),
        title,
        category,
        description,
        image: files[0] || "",
        images: files,
        budget,
        date: date || Date.now(),
        time: time || "فوري",
        location,
        notes: notes || "",
        isPublished: isPublished !== undefined ? isPublished : true,
        isUrgent: isUrgent === "true" || isUrgent === true,
      });
      res.status(201).json({ message: "Service Created Succefully", service });
    } catch (err) {
      res.status(500).json({ message: "Error: " + err.message });
    }
  }
);

app.get("/api/services/get", async (req, res) => {
  try {
    const services = await serviceModel.find().sort({ createdAt: -1 });
    res.status(200).json({ services });
  } catch (err) {
    res.status(500).json({ message: "error: " + err.message });
  }
});

app.get("/api/services/getbyuser/:id", async (req, res) => {
  try {
    const services = await serviceModel
      .find({ requesterId: req.params.id })
      .sort({ createdAt: -1 });
    res.status(200).json({ message: "Success", services });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= OFFERS & DASHBOARD =================

// إضافة عرض سعر من حرفي (لصفحة SubmitQuote)
app.post("/api/offers", authmiddleware, async (req, res) => {
  try {
    const craftsman = await userModel.findById(req.user.id);
    if (!craftsman) {
      return res.status(404).json({ message: "المستخدم غير موجود" });
    }

    const {
      serviceId,
      price,
      labor,
      parts,
      warranty,
      message,
      availability,
      distance,
    } = req.body;

    const service = await serviceModel.findById(serviceId);
    if (!service) return res.status(404).json({ message: "الطلب غير موجود" });

    const offer = await offerModel.create({
      serviceId: String(service._id),
      serviceTitle: service.title,
      craftsmanId: String(craftsman._id),
      craftsmanName: `${craftsman.fname} ${craftsman.lname}`.trim(),
      craftsmanSpecialty: craftsman.specialty || "فني صيانة",
      craftsmanRating: craftsman.rating || 5,
      reviewsCount: craftsman.reviewsCount || 0,
      price: Number(price),
      labor: Number(labor) || 0,
      parts: Number(parts) || 0,
      warranty: Number(warranty) || 30,
      message,
      availability: availability || "متاح اليوم",
      distance: distance || "3.2 كم",
    });

    res.status(201).json({ message: "تم إرسال العرض بنجاح", offer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// قبول عرض سعر وحفظ بيانات تأكيد الحجز من صفحة Checkout
app.patch("/api/offers/:offerId/accept", authmiddleware, async (req, res) => {
  try {
    const offer = await offerModel.findById(req.params.offerId);
    if (!offer) return res.status(404).json({ message: "العرض غير موجود" });

    const service = await serviceModel.findById(offer.serviceId);
    if (!service || String(service.requesterId) !== String(req.user.id)) {
      return res.status(403).json({ message: "غير مصرح لك بقبول هذا العرض" });
    }

    const { paymentMethod, visitDate, visitTime, notes, location } =
      req.body || {};

    offer.status = "accepted";
    await offer.save();

    await offerModel.updateMany(
      { serviceId: offer.serviceId, _id: { $ne: offer._id } },
      { $set: { status: "rejected" } }
    );

    service.status = "scheduled";
    service.acceptedOfferId = String(offer._id);
    service.technicianName = offer.craftsmanName;
    service.technicianSpecialty = offer.craftsmanSpecialty;
    service.technicianRating = offer.craftsmanRating;
    service.technicianReviews = offer.reviewsCount;
    service.finalPrice = offer.price;

    if (paymentMethod) service.paymentMethod = paymentMethod;
    if (visitDate) service.date = visitDate;
    if (visitTime) service.time = visitTime;
    if (notes !== undefined) service.notes = notes;
    if (location) service.location = location;

    await service.save();

    res.status(200).json({ message: "تم قبول العرض بنجاح", offer, service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// إحصائيات وبيانات لوحة تحكم العميل الحقيقية
app.get("/api/dashboard/customer", authmiddleware, async (req, res) => {
  try {
    const userId = String(req.user.id);
    const allServices = await serviceModel
      .find({ requesterId: userId })
      .sort({ createdAt: -1 });

    const serviceIds = allServices.map((s) => String(s._id));
    const allOffers = await offerModel
      .find({ serviceId: { $in: serviceIds } })
      .sort({ createdAt: -1 });

    const activeStatuses = ["open", "scheduled", "in_progress"];
    const activeServices = allServices.filter((s) =>
      activeStatuses.includes(s.status || "open")
    );
    const completedServices = allServices.filter(
      (s) => s.status === "completed"
    );
    const pendingOffers = allOffers.filter((o) => o.status === "pending");

    const lowestOfferPrice =
      pendingOffers.length > 0
        ? Math.min(...pendingOffers.map((o) => Number(o.price) || 0))
        : 0;

    const totalSpent = completedServices.reduce(
      (sum, s) => sum + (Number(s.finalPrice) || Number(s.budget) || 0),
      0
    );

    const ratedServices = completedServices.filter((s) => s.rating != null);
    const avgRating =
      ratedServices.length > 0
        ? (
            ratedServices.reduce((sum, s) => sum + s.rating, 0) /
            ratedServices.length
          ).toFixed(1)
        : "5.0";

    const scheduledService = activeServices.find(
      (s) => s.status === "scheduled"
    );

    const activeRequests = activeServices.slice(0, 5).map((service) => {
      const offersCount = pendingOffers.filter(
        (o) => o.serviceId === String(service._id)
      ).length;
      return {
        ...service.toObject(),
        offersCount,
      };
    });

    res.status(200).json({
      stats: {
        activeCount: activeServices.length,
        completedCount: completedServices.length,
        successRate: 100,
        avgRating,
        pendingOffersCount: pendingOffers.length,
        lowestOfferPrice,
        totalSpent,
        nextAppointmentText: scheduledService
          ? `موعد مجدول: ${scheduledService.time}`
          : "لا توجد زيارات مجدولة حالياً",
      },
      activeRequests,
      pendingOffers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= MY ORDERS =================

// جلب جميع طلبات العميل مع تفاصيل العروض المربوطة بكل طلب
app.get("/api/orders/my", authmiddleware, async (req, res) => {
  try {
    const userId = String(req.user.id);
    const services = await serviceModel
      .find({ requesterId: userId })
      .sort({ createdAt: -1 });

    const serviceIds = services.map((s) => String(s._id));
    const offers = await offerModel
      .find({ serviceId: { $in: serviceIds } })
      .sort({ price: 1 });

    const ordersWithOffers = services.map((service) => {
      const serviceOffers = offers.filter(
        (o) => o.serviceId === String(service._id) && o.status !== "rejected"
      );
      const prices = serviceOffers.map((o) => Number(o.price) || 0);

      return {
        ...service.toObject(),
        offers: serviceOffers,
        offersCount: serviceOffers.length,
        minOfferPrice: prices.length ? Math.min(...prices) : 0,
        maxOfferPrice: prices.length ? Math.max(...prices) : 0,
        avgOfferPrice: prices.length
          ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
          : 0,
      };
    });

    res.status(200).json({ orders: ordersWithOffers });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// إلغاء طلب مفتوح
app.patch("/api/orders/:id/cancel", authmiddleware, async (req, res) => {
  try {
    const service = await serviceModel.findById(req.params.id);
    if (!service || String(service.requesterId) !== String(req.user.id)) {
      return res.status(403).json({ message: "غير مصرح لك بتعديل هذا الطلب" });
    }
    service.status = "cancelled";
    await service.save();
    res.status(200).json({ message: "تم إلغاء الطلب", service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// تقييم الفني بعد اكتمال الطلب
app.patch("/api/orders/:id/rate", authmiddleware, async (req, res) => {
  try {
    const { rating, reviewComment } = req.body;
    const service = await serviceModel.findById(req.params.id);
    if (!service || String(service.requesterId) !== String(req.user.id)) {
      return res.status(403).json({ message: "غير مصرح لك بتقييم هذا الطلب" });
    }
    service.rating = Number(rating) || 5;
    service.reviewComment = reviewComment || "عمل متقن والتزام تام بالموعد";
    await service.save();
    res.status(200).json({ message: "تم حفظ التقييم بنجاح", service });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// جلب تفاصيل طلب واحد بكل عروضه (لصفحة /orders/:id و /submit-quote/:id)
app.get("/api/orders/:id", authmiddleware, async (req, res) => {
  try {
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "معرف الطلب غير صالح" });
    }

    const service = await serviceModel.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "الطلب غير موجود" });
    }

    const currentUser = await userModel.findById(req.user.id);
    const isOwner = String(service.requesterId) === String(req.user.id);
    const isPrivileged =
      currentUser &&
      (currentUser.role === "admin" ||
        currentUser.role === "worker" ||
        currentUser.role === "craftsman");

    if (!isOwner && !isPrivileged) {
      return res
        .status(403)
        .json({ message: "غير مصرح لك بعرض تفاصيل هذا الطلب" });
    }

    const offers = await offerModel
      .find({ serviceId: String(service._id) })
      .sort({ craftsmanRating: -1, price: 1 });

    res.status(200).json({
      order: service,
      offers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= ADMIN ANALYTICS & USERS =================
app.get("/api/admin/dashboard", authmiddleware, async (req, res) => {
  try {
    const currentUser = await userModel.findById(req.user.id);
    if (!currentUser || currentUser.role !== "admin") {
      return res.status(403).json({ message: "غير مصرح لك بالوصول" });
    }

    const days = Number(req.query.days) || 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const [users, periodServices] = await Promise.all([
      userModel.find().select("-password"),
      serviceModel.find({ createdAt: { $gte: since } }).sort({ createdAt: -1 }),
    ]);

    const clientsCount = users.filter((u) => u.role === "customer").length;
    const prosCount = users.filter(
      (u) => u.role === "worker" || u.role === "craftsman"
    ).length;
    const pendingPros = users.filter(
      (u) =>
        (u.role === "worker" || u.role === "craftsman") &&
        u.status === "pending"
    ).length;

    const completed = periodServices.filter((s) => s.status === "completed");
    const active = periodServices.filter((s) =>
      ["open", "scheduled", "in_progress"].includes(s.status || "open")
    );
    const revenue = completed.reduce(
      (sum, s) => sum + (Number(s.finalPrice) || Number(s.budget) || 0),
      0
    );

    const userMap = {};
    users.forEach((u) => {
      userMap[String(u._id)] = `${u.fname} ${u.lname}`.trim();
    });

    const formattedOrders = periodServices.slice(0, 10).map((s) => ({
      id: `MH-${String(s._id).slice(-5).toUpperCase()}`,
      _id: s._id,
      client: userMap[String(s.requesterId)] || "عميل مهارتي",
      pro: s.technicianName || "بانتظار فني",
      job: s.title,
      amount: Number(s.finalPrice) || Number(s.budget) || 0,
      status: s.status || "open",
      date: s.createdAt,
    }));

    const catCounts = {};
    periodServices.forEach((s) => {
      catCounts[s.category] = (catCounts[s.category] || 0) + 1;
    });

    res.status(200).json({
      currency: "ج.م",
      totalOrders: periodServices.length,
      pendingPros,
      stats: {
        users: users.length,
        clients: clientsCount,
        pros: prosCount,
        orders: periodServices.length,
        activeOrders: active.length,
        completedOrders: completed.length,
        revenue,
      },
      chart: {},
      services: Object.entries(catCounts).map(([name, count]) => ({
        name,
        count,
      })),
      orders: formattedOrders,
      system: { uptime: "99.9%", status: "مستقر" },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.patch("/api/admin/users/:id/status", authmiddleware, async (req, res) => {
  try {
    const admin = await userModel.findById(req.user.id);
    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "غير مصرح لك" });
    }
    const { status } = req.body;
    const updated = await userModel
      .findByIdAndUpdate(req.params.id, { status }, { new: true })
      .select("-password");
    res.status(200).json({ user: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= CRAFTSMAN PROFILE DATA =================
app.get("/api/craftsman/services", authmiddleware, async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select("fixedServices");
    res.status(200).json({ services: user?.fixedServices || [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put("/api/craftsman/services", authmiddleware, async (req, res) => {
  try {
    const user = await userModel
      .findByIdAndUpdate(
        req.user.id,
        { fixedServices: req.body.services || [] },
        { new: true }
      )
      .select("fixedServices");
    res.status(200).json({ services: user?.fixedServices || [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/api/craftsman/portfolio", authmiddleware, async (req, res) => {
  try {
    const user = await userModel
      .findById(req.user.id)
      .select("portfolioProjects");
    res.status(200).json({ projects: user?.portfolioProjects || [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put("/api/craftsman/portfolio", authmiddleware, async (req, res) => {
  try {
    const user = await userModel
      .findByIdAndUpdate(
        req.user.id,
        { portfolioProjects: req.body.projects || [] },
        { new: true }
      )
      .select("portfolioProjects");
    res.status(200).json({ projects: user?.portfolioProjects || [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= START SERVER =================
const run = async () => {
  await conn();
  console.log(`connected ya 3am elhag 3la localhost:${PORT}`);
  app.listen(PORT);
};

run();