// كل ما يخص المهني: أعمالي ودورة التنفيذ، المحفظة، الخدمات الثابتة، معرض الأعمال
const router = require("express").Router();
const {
  userModel,
  serviceModel,
  offerModel,
  disputeModel,
  fixedServiceModel,
  portfolioItemModel,
} = require("../db/db");
const {
  DAY,
  isValidId,
  httpError,
  pick,
  uploadLarge,
  filePaths,
  removeUploads,
  cleanupOnError,
  authmiddleware,
  requireRole,
  fullName,
} = require("../lib/common");
const {
  CATEGORY_KEYS,
  PLATFORM_FEE_PERCENT,
  DAILY_OFFERS_LIMIT,
} = require("../config/locale");

router.use("/api/pro", authmiddleware, requireRole("pro"));

const myId = (req) => String(req.currentUser._id);
const net = (amount) => Math.round(amount * (1 - PLATFORM_FEE_PERCENT / 100) * 100) / 100;
const payout = (s) => net((Number(s.finalPrice) || 0) * (s.payoutRatio ?? 1));

// العروض المقبولة للمهني ← الطلبات المرتبطة بها
const myAcceptedOffers = (providerId) =>
  offerModel.find({ craftsmanId: providerId, status: "accepted" }).lean();

// يحمّل طلبًا ويتأكد أن المهني الحالي هو صاحب العرض المقبول عليه
const loadMyJob = async (req) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الطلب غير صالح");
  const job = await serviceModel.findById(req.params.id);
  if (!job) throw httpError(404, "الطلب غير موجود");
  const offer =
    job.acceptedOfferId && isValidId(job.acceptedOfferId)
      ? await offerModel.findById(job.acceptedOfferId).lean()
      : null;
  if (!offer || offer.craftsmanId !== myId(req)) throw httpError(403, "هذا الطلب ليس من أعمالك");
  return { job, offer };
};

// ================= أعمالي (قرار 12) =================
router.get("/api/pro/jobs", async (req, res) => {
  const offers = await myAcceptedOffers(myId(req));
  const byId = Object.fromEntries(offers.map((o) => [String(o._id), o]));
  const jobs = await serviceModel
    .find({ acceptedOfferId: { $in: Object.keys(byId) } })
    .sort({ updatedAt: -1 })
    .lean();

  const [customers, disputes] = await Promise.all([
    userModel
      .find({ _id: { $in: jobs.map((j) => j.requesterId).filter(isValidId) } })
      .select("fname lname phone city address")
      .lean(),
    disputeModel
      .find({ orderId: { $in: jobs.map((j) => String(j._id)) }, status: { $ne: "resolved" } })
      .select("orderId number status category description response")
      .lean(),
  ]);
  const customerById = Object.fromEntries(customers.map((c) => [String(c._id), c]));
  const disputeByOrder = Object.fromEntries(disputes.map((d) => [d.orderId, d]));

  const list = jobs.map((j) => {
    const c = customerById[j.requesterId];
    const o = byId[j.acceptedOfferId];
    return {
      ...j,
      // بعد قبول العرض يحق للمهني رؤية بيانات التواصل والعنوان الكامل
      customer: c
        ? { name: fullName(c), phone: c.phone, city: c.city, address: c.address || "" }
        : null,
      offer: pick(o, ["price", "labor", "parts", "warranty", "visitTime", "duration", "arrivalAt"]),
      dispute: disputeByOrder[String(j._id)] || null,
      netEarning: net(Number(j.finalPrice) || 0),
    };
  });

  const counts = { all: list.length };
  ["scheduled", "in_progress", "completed", "cancelled"].forEach(
    (st) => (counts[st] = list.filter((j) => j.status === st).length)
  );
  const status = String(req.query.status || "");
  res.json({ jobs: status ? list.filter((j) => j.status === status) : list, counts });
});

// بدء العمل: scheduled → in_progress
router.patch("/api/pro/jobs/:id/start", async (req, res) => {
  const { job } = await loadMyJob(req);
  if (job.status !== "scheduled") throw httpError(409, "يمكن بدء العمل على الطلبات المجدولة فقط");
  Object.assign(job, {
    status: "in_progress",
    startedAt: new Date(),
    progress: 10,
    stageText: "وصل الفني وبدأ الفحص في الموقع",
  });
  await job.save();
  res.json({ message: "تم تسجيل بدء العمل", job });
});

// تحديث نسبة الإنجاز أثناء التنفيذ
router.patch("/api/pro/jobs/:id/progress", async (req, res) => {
  const { job } = await loadMyJob(req);
  if (job.status !== "in_progress") throw httpError(409, "الطلب ليس قيد التنفيذ");
  const progress = Math.round(Number(req.body.progress));
  if (!(progress >= 10 && progress <= 95)) {
    throw httpError(400, "نسبة الإنجاز يجب أن تكون بين 10% و 95%");
  }
  job.progress = progress;
  if (typeof req.body.stageText === "string" && req.body.stageText.trim()) {
    job.stageText = req.body.stageText.trim().slice(0, 120);
  }
  await job.save();
  res.json({ message: "تم تحديث نسبة الإنجاز", job });
});

// إنهاء العمل: in_progress → completed (المبلغ يبقى محجوزًا حتى يؤكد العميل)
router.patch("/api/pro/jobs/:id/complete", async (req, res) => {
  const { job } = await loadMyJob(req);
  if (job.status !== "in_progress") throw httpError(409, "يجب بدء العمل أولًا قبل إنهائه");
  Object.assign(job, {
    status: "completed",
    progress: 100,
    completedAt: new Date(),
    stageText: "تم إنهاء العمل وبانتظار تأكيد العميل",
    visitReport: typeof req.body.report === "string" ? req.body.report.trim().slice(0, 2000) : "",
  });
  await job.save();
  res.json({ message: "تم إنهاء العمل، بانتظار تأكيد العميل", job });
});

// ================= المحفظة ومؤشر الكفاءة (صفحة تصفح الطلبات) =================
router.get("/api/pro/dashboard", async (req, res) => {
  const me = req.currentUser;
  const id = myId(req);
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const weekAgo = new Date(Date.now() - 7 * DAY);

  const [offers, accepted] = await Promise.all([
    offerModel.find({ craftsmanId: id }).select("status createdAt").lean(),
    myAcceptedOffers(id),
  ]);
  const jobs = await serviceModel
    .find({ acceptedOfferId: { $in: accepted.map((o) => String(o._id)) } })
    .select("status paymentStatus finalPrice completedAt confirmedAt payoutRatio")
    .lean();

  const released = jobs.filter((j) => j.paymentStatus === "released");
  const completed = jobs.filter((j) => j.status === "completed");
  const decided = offers.filter((o) => o.status !== "pending").length;

  // نشاط آخر 7 أيام (أعمال مكتملة لكل يوم)
  const activity = Array.from({ length: 7 }, (_, i) => {
    const from = new Date(startOfDay.getTime() - (6 - i) * DAY);
    const to = new Date(from.getTime() + DAY);
    return completed.filter((j) => j.completedAt >= from && j.completedAt < to).length;
  });

  res.json({
    wallet: {
      balance: released.reduce((sum, j) => sum + payout(j), 0),
      pending: completed
        .filter((j) => ["held", "pending"].includes(j.paymentStatus))
        .reduce((sum, j) => sum + payout(j), 0),
      weekEarnings: released
        .filter((j) => (j.confirmedAt || j.completedAt) >= weekAgo)
        .reduce((sum, j) => sum + payout(j), 0),
      activeOffers: offers.filter((o) => o.status === "pending").length,
      offersUsed: offers.filter((o) => o.createdAt >= startOfDay).length,
      offersLimit: DAILY_OFFERS_LIMIT,
      feePercent: PLATFORM_FEE_PERCENT,
    },
    stats: {
      rating: me.rating,
      reviewsCount: me.reviewsCount,
      jobs: completed.length,
      acceptance: decided ? Math.round((accepted.length / decided) * 100) : null,
      level:
        completed.length >= 50 ? "مستوى النخبة" : completed.length >= 10 ? "محترف معتمد" : "مهني جديد",
      activity,
    },
    profile: {
      status: me.status,
      city: me.city,
      acceptingInstant: me.acceptingInstant !== false,
    },
  });
});

// Toggle "استقبال الطلبات الفورية"
router.patch("/api/pro/availability", async (req, res) => {
  const acceptingInstant = req.body.acceptingInstant === true || req.body.acceptingInstant === "true";
  await userModel.findByIdAndUpdate(myId(req), { acceptingInstant });
  res.json({ acceptingInstant });
});

// ================= نقل البيانات القديمة (مصفوفات داخل المستخدم) =================
const migrateLegacy = async (req) => {
  const me = req.currentUser;
  const id = myId(req);
  const legacyServices = Array.isArray(me.fixedServices) ? me.fixedServices : [];
  const legacyProjects = Array.isArray(me.portfolioProjects) ? me.portfolioProjects : [];
  if (!legacyServices.length && !legacyProjects.length) return;

  const services = legacyServices
    .filter((s) => s && s.title && Number(s.price) > 0)
    .map((s) => ({
      providerId: id,
      title: s.title,
      category: CATEGORY_KEYS.includes(s.category) ? s.category : "devices",
      description: s.description || "",
      price: Number(s.price),
      duration: Number(s.duration) || 30,
      warranty: Number(s.warranty) || 0,
      includes: Array.isArray(s.includes) ? s.includes : [],
      active: s.active !== false,
    }));
  // روابط blob: المحفوظة سابقًا كانت مؤقتة في المتصفح ولا يمكن استرجاعها
  const projects = legacyProjects
    .filter((p) => p && p.title)
    .map((p) => ({
      providerId: id,
      title: p.title,
      category: CATEGORY_KEYS.includes(p.category) ? p.category : "devices",
      description: p.description || "",
      location: p.location && p.location !== "-" ? p.location : "",
      duration: p.duration && p.duration !== "-" ? p.duration : "",
      images: (p.images || []).filter(
        (img) => img && typeof img.url === "string" && img.url.startsWith("uploads/")
      ),
    }));

  if (services.length) await fixedServiceModel.insertMany(services);
  if (projects.length) await portfolioItemModel.insertMany(projects);
  await userModel.findByIdAndUpdate(id, { fixedServices: [], portfolioProjects: [] });
  me.fixedServices = [];
  me.portfolioProjects = [];
};

// ================= الخدمات الثابتة =================
const SERVICE_FIELDS = ["title", "category", "description", "price", "duration", "warranty", "includes", "active"];

const serviceView = (s) => ({
  id: String(s._id),
  title: s.title,
  category: s.category,
  description: s.description,
  price: s.price,
  duration: s.duration,
  warranty: s.warranty,
  includes: s.includes,
  active: s.active,
  // الحجز المباشر للخدمات الثابتة يُبنى مع صفحتي الاستكشاف والملف العام
  bookings: 0,
});

const cleanServiceInput = (body) => {
  const data = pick(body, SERVICE_FIELDS);
  if (data.includes !== undefined) {
    data.includes = (Array.isArray(data.includes) ? data.includes : String(data.includes).split(/[،,]/))
      .map((x) => String(x).trim())
      .filter(Boolean)
      .slice(0, 12);
  }
  if (data.active !== undefined) data.active = data.active === true || data.active === "true";
  return data;
};

router.get("/api/pro/fixed-services", async (req, res) => {
  await migrateLegacy(req);
  const services = (await fixedServiceModel.find({ providerId: myId(req) }).sort({ createdAt: -1 })).map(
    serviceView
  );
  res.json({
    services,
    stats: {
      active: services.filter((s) => s.active).length,
      bookings: 0,
      earnings: 0,
    },
  });
});

router.post("/api/pro/fixed-services", async (req, res) => {
  const service = await fixedServiceModel.create({ ...cleanServiceInput(req.body), providerId: myId(req) });
  res.status(201).json({ service: serviceView(service) });
});

router.patch("/api/pro/fixed-services/:id", async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الخدمة غير صالح");
  const service = await fixedServiceModel.findOneAndUpdate(
    { _id: req.params.id, providerId: myId(req) },
    { $set: cleanServiceInput(req.body) },
    { returnDocument: "after", runValidators: true }
  );
  if (!service) throw httpError(404, "الخدمة غير موجودة");
  res.json({ service: serviceView(service) });
});

router.delete("/api/pro/fixed-services/:id", async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الخدمة غير صالح");
  const service = await fixedServiceModel.findOneAndDelete({ _id: req.params.id, providerId: myId(req) });
  if (!service) throw httpError(404, "الخدمة غير موجودة");
  res.json({ message: "تم حذف الخدمة" });
});

// ================= معرض الأعمال =================
const projectView = (p) => ({
  id: String(p._id),
  title: p.title,
  description: p.description,
  category: p.category,
  location: p.location || "-",
  duration: p.duration || "-",
  date: new Date(p.completedAt || p.createdAt).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }),
  beforeAfter: p.beforeAfter,
  badge: p.badge?.text ? p.badge : null,
  images: p.images,
});

router.get("/api/pro/portfolio", async (req, res) => {
  await migrateLegacy(req);
  const projects = (await portfolioItemModel.find({ providerId: myId(req) }).sort({ createdAt: -1 })).map(
    projectView
  );
  const month = new Date().toISOString().slice(0, 7);
  const views = req.currentUser.profileViews?.month === month ? req.currentUser.profileViews.count : 0;
  const withBeforeAfter = projects.filter((p) => p.images.length >= 2).length;
  res.json({
    projects,
    stats: {
      projects: projects.length,
      images: projects.reduce((sum, p) => sum + p.images.length, 0),
      views,
      beforeAfter: projects.length ? Math.round((withBeforeAfter / projects.length) * 100) : 0,
    },
  });
});

// رفع فعلي للصور (بدل روابط blob: المؤقتة)
router.post("/api/pro/portfolio", uploadLarge.array("images", 8), (req, res) =>
  cleanupOnError(req, async () => {
    const paths = filePaths(req.files);
    if (!paths.length) throw httpError(400, "ارفع صورة واحدة على الأقل");
    const beforeAfter = String(req.body.beforeAfter) === "true" && paths.length >= 2;
    const project = await portfolioItemModel.create({
      ...pick(req.body, ["title", "category", "description", "location", "duration"]),
      providerId: myId(req),
      beforeAfter,
      images: paths.map((url, i) => ({
        url,
        label: beforeAfter && i === 0 ? "قبل" : beforeAfter && i === 1 ? "بعد" : "",
      })),
    });
    res.status(201).json({ project: projectView(project) });
  })
);

router.patch("/api/pro/portfolio/:id", async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف المشروع غير صالح");
  const project = await portfolioItemModel.findOneAndUpdate(
    { _id: req.params.id, providerId: myId(req) },
    { $set: pick(req.body, ["title", "category", "description", "location", "duration"]) },
    { returnDocument: "after", runValidators: true }
  );
  if (!project) throw httpError(404, "المشروع غير موجود");
  res.json({ project: projectView(project) });
});

router.delete("/api/pro/portfolio/:id", async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف المشروع غير صالح");
  const project = await portfolioItemModel.findOneAndDelete({ _id: req.params.id, providerId: myId(req) });
  if (!project) throw httpError(404, "المشروع غير موجود");
  removeUploads(project.images.map((img) => img.url));
  res.json({ message: "تم حذف المشروع" });
});

module.exports = router;
