// معالج اعتماد المهني (شاشة 6) + الوثائق الخاصة (قرار 15: صورة الهوية فقط بدون رقم)
// ⚠️ الوثائق تُحفظ في private/documents ولا تُخدم من /uploads العام —
// تُقرأ فقط عبر endpoints محمية لصاحبها وللأدمن
const router = require("express").Router();
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const multer = require("multer");
const { userModel } = require("../db/db");
const { STORAGE_DIR, isValidId, httpError, authmiddleware, requireRole, isPro } = require("../lib/common");
const { CATEGORIES, CATEGORY_KEYS, CITIES, CITY_NAMES } = require("../config/locale");

const DOCS_DIR = path.join(STORAGE_DIR, "private", "documents");
fs.mkdirSync(DOCS_DIR, { recursive: true });

const DOC_TYPES = ["idCard", "license"];
const DOC_EXT = { "image/jpeg": ".jpg", "image/png": ".png", "application/pdf": ".pdf" };
const uploadDoc = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, DOCS_DIR),
    filename: (req, file, cb) => cb(null, `${crypto.randomUUID()}${DOC_EXT[file.mimetype]}`),
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    DOC_EXT[file.mimetype] ? cb(null, true) : cb(httpError(400, "مسموح بملفات PNG أو JPG أو PDF فقط")),
});

const removeDoc = (doc) => {
  if (doc?.path) fs.unlink(path.join(DOCS_DIR, path.basename(doc.path)), () => {});
};

// يرسل الوثيقة كملف (inline) بعد التحقق من الصلاحية
const sendDoc = (res, doc) => {
  if (!doc?.path) throw httpError(404, "لم يتم رفع هذه الوثيقة");
  const file = path.join(DOCS_DIR, path.basename(doc.path));
  if (!fs.existsSync(file)) throw httpError(404, "الملف غير موجود");
  res.setHeader("Content-Type", doc.mime || "application/octet-stream");
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.sendFile(file);
};

const proOnly = [authmiddleware, requireRole("pro")];

// ================= حالة المعالج =================
const sections = (u) => ({
  specialty: Boolean(u.mainCategory) && u.subSpecialties.length > 0,
  experience: u.experienceYears > 0 && u.inspectionFee >= 0 && u.serviceAreas.length > 0,
  documents: Boolean(u.documents?.idCard?.path),
});

const docView = (d) => (d?.path ? { name: d.name, mime: d.mime, uploadedAt: d.uploadedAt } : null);

const onboardingView = (u) => {
  const done = sections(u);
  const doneCount = Object.values(done).filter(Boolean).length;
  const finished = ["submitted", "approved"].includes(u.onboardingStatus);
  return {
    status: u.onboardingStatus || "draft",
    accountStatus: u.status,
    statusReason: u.statusReason || "",
    step: u.onboardingStep || 1,
    sections: done,
    // 4 خطوات: الأقسام الثلاثة + الإرسال
    percent: Math.round(((doneCount + (finished ? 1 : 0)) / 4) * 100),
    data: {
      mainCategory: u.mainCategory || "",
      subSpecialties: u.subSpecialties || [],
      experienceYears: u.experienceYears || 0,
      inspectionFee: u.inspectionFee || 0,
      city: u.city || "",
      serviceAreas: u.serviceAreas || [],
      headline: u.headline || "",
      bio: u.bio || "",
    },
    documents: { idCard: docView(u.documents?.idCard), license: docView(u.documents?.license) },
    termsAccepted: Boolean(u.termsAcceptedAt),
    submittedAt: u.submittedAt || null,
    goldBadge: Boolean(u.goldBadge),
  };
};

const locked = (u) => u.onboardingStatus === "submitted";

router.get("/api/pro/onboarding", ...proOnly, async (req, res) => {
  res.json(onboardingView(req.currentUser));
});

// حفظ خطوة / مسودة — كل الحقول اختيارية (حفظ جزئي)
router.patch("/api/pro/onboarding", ...proOnly, async (req, res) => {
  const u = req.currentUser;
  if (locked(u)) throw httpError(409, "طلبك قيد المراجعة حاليًا، لا يمكن التعديل حتى يرد فريق مهارتي");
  const b = req.body || {};

  if (b.mainCategory !== undefined) {
    if (!CATEGORY_KEYS.includes(b.mainCategory)) throw httpError(400, "اختر المجال المهني من القائمة");
    // المسمى اللي بيظهر مع العروض وفي لوحة الأدمن يتبع المجال المختار
    if (!u.specialty || u.mainCategory !== b.mainCategory) u.specialty = CATEGORIES[b.mainCategory];
    u.mainCategory = b.mainCategory;
  }
  if (b.subSpecialties !== undefined) {
    if (!Array.isArray(b.subSpecialties)) throw httpError(400, "التخصصات الفرعية غير صالحة");
    u.subSpecialties = [...new Set(b.subSpecialties.map((s) => String(s).trim().slice(0, 40)).filter(Boolean))].slice(0, 12);
  }
  if (b.experienceYears !== undefined) {
    const y = Number(b.experienceYears);
    if (!(y >= 1 && y <= 60)) throw httpError(400, "سنوات الخبرة من 1 إلى 60");
    u.experienceYears = Math.round(y);
  }
  if (b.inspectionFee !== undefined) {
    const fee = Number(b.inspectionFee);
    if (!(fee >= 0 && fee <= 2000)) throw httpError(400, "رسوم الكشف من 0 إلى 2000 ج.م");
    u.inspectionFee = Math.round(fee);
  }
  if (b.city !== undefined) {
    if (!CITY_NAMES.includes(b.city)) throw httpError(400, "اختر محافظة من القائمة");
    if (b.city !== u.city) u.serviceAreas = [];
    u.city = b.city;
  }
  if (b.serviceAreas !== undefined) {
    if (!Array.isArray(b.serviceAreas)) throw httpError(400, "مناطق الخدمة غير صالحة");
    const allowed = CITIES[u.city] || [];
    const bad = b.serviceAreas.find((a) => !allowed.includes(a));
    if (bad) throw httpError(400, `"${bad}" ليست ضمن مناطق ${u.city}`);
    u.serviceAreas = [...new Set(b.serviceAreas)];
  }
  if (b.headline !== undefined) u.headline = String(b.headline).trim().slice(0, 90);
  if (b.bio !== undefined) u.bio = String(b.bio).trim().slice(0, 1500);
  if (b.step !== undefined) u.onboardingStep = Math.min(4, Math.max(1, Number(b.step) || 1));
  if (!u.onboardingStatus || u.onboardingStatus === "rejected") u.onboardingStatus = "draft";

  await u.save();
  res.json({ message: "تم الحفظ", onboarding: onboardingView(u) });
});

// رفع وثيقة (multipart: type=idCard|license, file)
router.post("/api/pro/documents", ...proOnly, uploadDoc.single("file"), async (req, res) => {
  const u = req.currentUser;
  const type = req.body.type;
  try {
    if (!DOC_TYPES.includes(type)) throw httpError(400, "نوع الوثيقة غير صالح");
    if (!req.file) throw httpError(400, "اختر ملفًا");
    if (locked(u)) throw httpError(409, "طلبك قيد المراجعة حاليًا");
  } catch (err) {
    if (req.file) fs.unlink(req.file.path, () => {});
    throw err;
  }
  // نسخة من المسار القديم قبل التعديل (الكائن نفسه بيتحدث بعد set)
  const oldPath = u.documents?.[type]?.path;
  u.set(`documents.${type}`, {
    path: req.file.filename,
    name: String(req.file.originalname || "document").slice(0, 120),
    mime: req.file.mimetype,
    uploadedAt: new Date(),
  });
  if (!u.onboardingStatus) u.onboardingStatus = "draft";
  await u.save();
  if (oldPath) removeDoc({ path: oldPath });
  res.status(201).json({ message: "تم الرفع بنجاح", onboarding: onboardingView(u) });
});

router.delete("/api/pro/documents/:type", ...proOnly, async (req, res) => {
  const u = req.currentUser;
  if (!DOC_TYPES.includes(req.params.type)) throw httpError(400, "نوع الوثيقة غير صالح");
  if (locked(u)) throw httpError(409, "طلبك قيد المراجعة حاليًا");
  const oldPath = u.documents?.[req.params.type]?.path;
  if (!oldPath) throw httpError(404, "لم يتم رفع هذه الوثيقة");
  u.set(`documents.${req.params.type}`, undefined);
  await u.save();
  removeDoc({ path: oldPath });
  res.json({ message: "تم حذف الملف", onboarding: onboardingView(u) });
});

// صاحب الوثيقة يعرضها
router.get("/api/pro/documents/:type", ...proOnly, async (req, res) => {
  if (!DOC_TYPES.includes(req.params.type)) throw httpError(400, "نوع الوثيقة غير صالح");
  sendDoc(res, req.currentUser.documents?.[req.params.type]);
});

// إرسال للمراجعة
router.post("/api/pro/onboarding/submit", ...proOnly, async (req, res) => {
  const u = req.currentUser;
  if (locked(u)) throw httpError(409, "طلبك مُرسل بالفعل وقيد المراجعة");
  const done = sections(u);
  if (!done.specialty) throw httpError(400, "أكمل قسم التخصص والمهنة أولًا");
  if (!done.experience) throw httpError(400, "أكمل قسم الخبرة والتسعير ومناطق الخدمة");
  if (!done.documents) throw httpError(400, "ارفع صورة الهوية الوطنية — إلزامية للاعتماد");
  if (req.body?.acceptTerms !== true) throw httpError(400, "لازم توافق على صحة البيانات والشروط والخصوصية");

  u.termsAcceptedAt = new Date();
  u.submittedAt = new Date();
  u.onboardingStep = 4;
  // مهني معتمد من قبل (حساب قديم) ← تحديث بياناته يكفي
  u.onboardingStatus = ["active", "warning"].includes(u.status) ? "approved" : "submitted";
  if (u.onboardingStatus === "submitted") u.statusReason = "";
  await u.save();
  res.json({
    message:
      u.onboardingStatus === "approved"
        ? "تم تحديث ملفك المهني"
        : "تم إرسال طلبك للمراجعة، هيتم الرد خلال 24–48 ساعة",
    onboarding: onboardingView(u),
  });
});

// ================= الأدمن =================
router.get("/api/admin/users/:id/documents/:type", authmiddleware, requireRole("admin"), async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف المستخدم غير صالح");
  if (!DOC_TYPES.includes(req.params.type)) throw httpError(400, "نوع الوثيقة غير صالح");
  const u = await userModel.findById(req.params.id).select("role documents").lean();
  if (!u || !isPro(u.role)) throw httpError(404, "المهني غير موجود");
  sendDoc(res, u.documents?.[req.params.type]);
});

module.exports = router;
module.exports.onboardingView = onboardingView;
