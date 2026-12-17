// صفحات عامة (بدون تسجيل دخول): المهنيون، الملف العام، الكتالوج، إحصاءات الرئيسية
const router = require("express").Router();
const {
  userModel,
  serviceModel,
  fixedServiceModel,
  portfolioItemModel,
} = require("../db/db");
const { PRO_ROLES, isValidId, httpError, optionalAuth, fullName } = require("../lib/common");
const { ratingSummary, listReviews } = require("../lib/reviews");
const { CATEGORY_KEYS, CITY_NAMES } = require("../config/locale");

// المهني الظاهر للعامة: دور مهني + حساب نشط (المعلّق والموقوف لا يظهران)
const PUBLIC_PRO = { role: { $in: PRO_ROLES }, status: { $in: ["active", "warning"] } };
const PUBLIC_FIELDS =
  "fname lname city district avatar headline bio specialty mainCategory experienceYears inspectionFee serviceAreas languages workingHours avgResponseMinutes rating reviewsCount acceptingInstant createdAt status";

const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const monthKey = () => new Date().toISOString().slice(0, 7);

// أعمال مكتملة + مبالغ لكل مهني { id: { completed, onTime } }
const jobStats = async (ids) => {
  const rows = await serviceModel.aggregate([
    { $match: { technicianId: { $in: ids.map(String) }, status: "completed" } },
    { $group: { _id: "$technicianId", completed: { $sum: 1 } } },
  ]);
  return Object.fromEntries(rows.map((r) => [r._id, r.completed]));
};

// أقل سعر وتصنيفات الخدمات الثابتة النشطة لكل مهني
const serviceStats = async (ids) => {
  const rows = await fixedServiceModel.aggregate([
    { $match: { providerId: { $in: ids.map(String) }, active: true } },
    {
      $group: {
        _id: "$providerId",
        minPrice: { $min: "$price" },
        categories: { $addToSet: "$category" },
        count: { $sum: 1 },
      },
    },
  ]);
  return Object.fromEntries(rows.map((r) => [r._id, r]));
};

// كارت المهني (الرئيسية + الاستكشاف + الملف) — بدون بريد أو هاتف أو عنوان تفصيلي
const providerCard = (u, completed = 0, svc) => ({
  id: String(u._id),
  name: fullName(u),
  avatar: u.avatar || "",
  headline: u.headline || u.specialty || "فني صيانة معتمد",
  specialty: u.specialty || "",
  category: u.mainCategory || svc?.categories?.[0] || "",
  city: u.city || "",
  district: u.district || "",
  bio: u.bio || "",
  experienceYears: u.experienceYears || 0,
  inspectionFee: u.inspectionFee || 0,
  // التقييم الافتراضي 5 لحساب جديد بلا مراجعات ← لا نعرضه كتقييم حقيقي
  rating: u.reviewsCount > 0 ? u.rating : null,
  reviewsCount: u.reviewsCount || 0,
  completedJobs: completed,
  startingPrice: svc?.minPrice || u.inspectionFee || null,
  servicesCount: svc?.count || 0,
  verified: u.status === "active",
  instant: u.acceptingInstant !== false,
});

// ================= المهنيون =================
// GET /api/providers?category=&city=&q=&sort=rating|jobs|newest&limit=&page=
router.get("/api/providers", async (req, res) => {
  const filter = { ...PUBLIC_PRO };
  if (CITY_NAMES.includes(req.query.city)) filter.city = req.query.city;
  if (req.query.q) {
    const rx = new RegExp(escapeRegex(String(req.query.q).trim().slice(0, 60)), "i");
    filter.$or = [{ fname: rx }, { lname: rx }, { specialty: rx }, { headline: rx }];
  }
  if (CATEGORY_KEYS.includes(req.query.category)) {
    const withServices = await fixedServiceModel
      .distinct("providerId", { category: req.query.category, active: true });
    filter.$and = [
      { $or: [{ mainCategory: req.query.category }, { _id: { $in: withServices.filter(isValidId) } }] },
    ];
  }

  const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 6));
  const page = Math.max(1, Number(req.query.page) || 1);
  const sort =
    req.query.sort === "newest"
      ? { createdAt: -1 }
      : { reviewsCount: -1, rating: -1, createdAt: 1 };

  const [total, users] = await Promise.all([
    userModel.countDocuments(filter),
    userModel.find(filter).select(PUBLIC_FIELDS).sort(sort).skip((page - 1) * limit).limit(limit).lean(),
  ]);
  const ids = users.map((u) => String(u._id));
  const [jobs, svc] = await Promise.all([jobStats(ids), serviceStats(ids)]);
  let items = users.map((u) => providerCard(u, jobs[String(u._id)], svc[String(u._id)]));
  // "الأعلى تقييمًا": من لهم تقييمات حقيقية أولًا ثم الأكثر أعمالًا
  if (req.query.sort !== "newest") {
    items = items.sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || b.completedJobs - a.completedJobs
    );
  }
  res.json({ items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
});

// الملف العام لمهني واحد + خدماته الثابتة النشطة + معرض أعماله + ملخص التقييمات
router.get("/api/providers/:id", optionalAuth, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف المهني غير صالح");
  const user = await userModel.findOne({ _id: req.params.id, ...PUBLIC_PRO }).select(PUBLIC_FIELDS + " profileViews");
  if (!user) throw httpError(404, "المهني غير موجود أو غير متاح حاليًا");
  const id = String(user._id);

  // قرار 14: عداد مشاهدات شهري (لا يُحسب لصاحب الملف)
  if (req.user?.id !== id) {
    const month = monthKey();
    const same = user.profileViews?.month === month;
    await userModel.updateOne(
      { _id: id },
      same ? { $inc: { "profileViews.count": 1 } } : { $set: { profileViews: { month, count: 1 } } }
    );
  }

  const [jobs, svc, services, projects, summary, totalAssigned, startedJobs] = await Promise.all([
    jobStats([id]),
    serviceStats([id]),
    fixedServiceModel.find({ providerId: id, active: true }).sort({ price: 1 }).lean(),
    portfolioItemModel.find({ providerId: id }).sort({ completedAt: -1 }).limit(12).lean(),
    ratingSummary(id),
    serviceModel.countDocuments({ technicianId: id, status: { $ne: "cancelled" } }),
    // الالتزام: الأعمال التي بدأت في يوم الموعد أو قبله
    serviceModel.find({ technicianId: id, startedAt: { $exists: true } }).select("startedAt date").lean(),
  ]);
  const dayOf = (d) => new Date(d).toDateString();
  const started = startedJobs.length;
  const onTime = startedJobs.filter(
    (j) => !j.date || new Date(dayOf(j.startedAt)) <= new Date(dayOf(j.date))
  ).length;

  res.json({
    provider: {
      ...providerCard(user.toObject(), jobs[id], svc[id]),
      serviceAreas: user.serviceAreas || [],
      languages: user.languages?.length ? user.languages : ["العربية"],
      workingHours: user.workingHours || [],
      avgResponseMinutes: user.avgResponseMinutes || null,
      memberSince: user.createdAt,
    },
    metrics: {
      punctuality: started ? Math.round((onTime / started) * 100) : null,
      satisfaction: summary.satisfaction,
      activeJobs: totalAssigned - (jobs[id] || 0),
    },
    services: services.map((s) => ({
      id: String(s._id),
      title: s.title,
      category: s.category,
      description: s.description,
      price: s.price,
      duration: s.duration,
      warranty: s.warranty,
      includes: s.includes,
    })),
    portfolio: projects.map((p) => ({
      id: String(p._id),
      title: p.title,
      category: p.category,
      description: p.description,
      location: p.location || "",
      completedAt: p.completedAt,
      beforeAfter: p.beforeAfter,
      images: p.images,
    })),
    reviewsSummary: summary,
  });
});

// تقييمات مهني (عام): ?tab=all|top|photos&sort=newest|highest|lowest&page=
router.get("/api/providers/:id/reviews", optionalAuth, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف المهني غير صالح");
  if (!(await userModel.exists({ _id: req.params.id, ...PUBLIC_PRO }))) {
    throw httpError(404, "المهني غير موجود");
  }
  const [summary, list] = await Promise.all([
    ratingSummary(req.params.id),
    listReviews(req.params.id, req.query, req.user?.id),
  ]);
  res.json({ summary, ...list });
});

// ================= كتالوج الخدمات الثابتة (شاشة 2) =================
// GET /api/catalog?q=&category=&city=&minPrice=&maxPrice=&minRating=&verified=&instant=&sort=rating|price|newest&page=&limit=
router.get("/api/catalog", async (req, res) => {
  const q = req.query;
  const proFilter = { ...PUBLIC_PRO };
  if (CITY_NAMES.includes(q.city)) proFilter.city = q.city;
  if (q.verified === "1" || q.verified === "true") proFilter.status = "active";
  if (q.instant === "1" || q.instant === "true") proFilter.acceptingInstant = { $ne: false };
  const minRating = Number(q.minRating) || 0;
  if (minRating > 0) Object.assign(proFilter, { rating: { $gte: minRating }, reviewsCount: { $gt: 0 } });

  const pros = await userModel.find(proFilter).select(PUBLIC_FIELDS).lean();
  const proById = Object.fromEntries(pros.map((p) => [String(p._id), p]));

  const base = { providerId: { $in: Object.keys(proById) }, active: true };
  const price = {};
  if (Number(q.minPrice) > 0) price.$gte = Number(q.minPrice);
  if (Number(q.maxPrice) > 0) price.$lte = Number(q.maxPrice);
  if (Object.keys(price).length) base.price = price;
  if (q.q) {
    const rx = new RegExp(escapeRegex(String(q.q).trim().slice(0, 60)), "i");
    base.$or = [{ title: rx }, { description: rx }, { includes: rx }];
  }

  // عدد الخدمات لكل تصنيف (قبل فلتر التصنيف نفسه) لعرضه بجوار الـ checkbox
  const countsRows = await fixedServiceModel.aggregate([
    { $match: base },
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);
  const categoryCounts = Object.fromEntries(countsRows.map((r) => [r._id, r.count]));

  const categories = String(q.category || "")
    .split(",")
    .filter((c) => CATEGORY_KEYS.includes(c));
  const filter = categories.length ? { ...base, category: { $in: categories } } : base;

  let services = await fixedServiceModel.find(filter).lean();
  const sorters = {
    price: (a, b) => a.price - b.price,
    newest: (a, b) => b.createdAt - a.createdAt,
    rating: (a, b) => {
      const pa = proById[a.providerId];
      const pb = proById[b.providerId];
      const ra = pa.reviewsCount > 0 ? pa.rating : 0;
      const rb = pb.reviewsCount > 0 ? pb.rating : 0;
      return rb - ra || pb.reviewsCount - pa.reviewsCount || a.price - b.price;
    },
  };
  services = services.sort(sorters[q.sort] || sorters.rating);

  const limit = Math.min(24, Math.max(1, Number(q.limit) || 8));
  const total = services.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(pages, Math.max(1, Number(q.page) || 1));
  const slice = services.slice((page - 1) * limit, page * limit);
  const jobs = await jobStats([...new Set(slice.map((s) => s.providerId))]);

  res.json({
    items: slice.map((s) => ({
      id: String(s._id),
      title: s.title,
      category: s.category,
      description: s.description,
      price: s.price,
      duration: s.duration,
      warranty: s.warranty,
      includes: s.includes,
      provider: providerCard(proById[s.providerId], jobs[s.providerId]),
    })),
    total,
    page,
    pages,
    categoryCounts,
  });
});

// ================= أرقام الصفحة الرئيسية =================
router.get("/api/stats/public", async (req, res) => {
  const pros = await userModel.find(PUBLIC_PRO).select("_id mainCategory rating reviewsCount").lean();
  const ids = pros.map((p) => String(p._id));
  const serviceCats = await fixedServiceModel.aggregate([
    { $match: { providerId: { $in: ids }, active: true } },
    { $group: { _id: "$category", providers: { $addToSet: "$providerId" } } },
  ]);
  // عدد المهنيين لكل تصنيف = التخصص الرئيسي ∪ من يقدّم خدمة ثابتة فيه
  const sets = Object.fromEntries(CATEGORY_KEYS.map((k) => [k, new Set()]));
  pros.forEach((p) => p.mainCategory && sets[p.mainCategory]?.add(String(p._id)));
  serviceCats.forEach((r) => r.providers.forEach((pid) => sets[r._id]?.add(pid)));

  const [completedOrders, ratedAgg] = await Promise.all([
    serviceModel.countDocuments({ status: "completed" }),
    serviceModel.aggregate([
      { $match: { rating: { $ne: null } } },
      { $group: { _id: null, total: { $sum: 1 }, happy: { $sum: { $cond: [{ $gte: ["$rating", 4] }, 1, 0] } } } },
    ]),
  ]);
  const rated = ratedAgg[0];
  res.json({
    providers: pros.length,
    completedOrders,
    satisfaction: rated?.total ? Math.round((rated.happy / rated.total) * 100) : null,
    categoryCounts: Object.fromEntries(CATEGORY_KEYS.map((k) => [k, sets[k].size])),
  });
});

module.exports = router;
