// حساب المستخدم (شاشة 7): البيانات الشخصية، الصورة، العناوين المحفوظة، ملخص النشاط
const router = require("express").Router();
const { userModel, serviceModel } = require("../db/db");
const {
  isValidId,
  httpError,
  upload,
  filePaths,
  removeUploads,
  cleanupOnError,
  authmiddleware,
  requireRole,
} = require("../lib/common");
const { CITIES, CITY_NAMES, normalizePhone, isEgyptianMobile } = require("../config/locale");

router.use(["/api/user/profile", "/api/user/avatar", "/api/user/addresses", "/api/me/summary"], authmiddleware, requireRole());

const MAX_ADDRESSES = 8;
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
// حدود مصر التقريبية — لرفض الإحداثيات الخاطئة
const inEgypt = (lat, lng) => lat >= 21.5 && lat <= 32 && lng >= 24.5 && lng <= 37.5;

const safeUser = (u) => {
  const o = u.toObject ? u.toObject() : u;
  delete o.password;
  // مسارات الوثائق الخاصة لا تخرج للواجهة
  if (o.documents) {
    for (const k of Object.keys(o.documents)) {
      if (o.documents[k]?.path) o.documents[k] = { name: o.documents[k].name, uploadedAt: o.documents[k].uploadedAt, mime: o.documents[k].mime };
    }
  }
  return o;
};

// ================= البيانات الشخصية =================
router.patch("/api/user/profile", async (req, res) => {
  const user = req.currentUser;
  const b = req.body || {};
  const errors = {};

  if (b.fname !== undefined) {
    if (str(b.fname, 40).length < 2) errors.fname = "أدخل الاسم الأول";
    else user.fname = str(b.fname, 40);
  }
  if (b.lname !== undefined) {
    if (str(b.lname, 40).length < 2) errors.lname = "أدخل اسم العائلة";
    else user.lname = str(b.lname, 40);
  }
  if (b.phone !== undefined) {
    if (!isEgyptianMobile(b.phone)) errors.phone = "أدخل رقم موبايل مصري صحيح (010 / 011 / 012 / 015)";
    else user.phone = normalizePhone(b.phone);
  }
  if (b.bdate !== undefined) {
    if (!b.bdate) user.bdate = undefined;
    else if (Number.isNaN(Date.parse(b.bdate)) || new Date(b.bdate) > new Date()) errors.bdate = "تاريخ الميلاد غير صحيح";
    else user.bdate = b.bdate;
  }
  if (b.city !== undefined) {
    if (!CITY_NAMES.includes(b.city)) errors.city = "اختر محافظة من القائمة";
    else user.city = b.city;
  }
  if (b.district !== undefined) {
    const district = str(b.district, 60);
    if (district && !(CITIES[user.city] || []).includes(district)) errors.district = "اختر الحي من القائمة";
    else user.district = district;
  }
  if (b.notifyEnabled !== undefined) user.notifyEnabled = b.notifyEnabled === true || b.notifyEnabled === "true";

  if (Object.keys(errors).length) {
    return res.status(400).json({ message: Object.values(errors)[0], errors });
  }
  await user.save();
  res.json({ message: "تم حفظ التغييرات", user: safeUser(user) });
});

// الصورة الشخصية (multipart: avatar)
router.post("/api/user/avatar", upload.single("avatar"), (req, res) =>
  cleanupOnError(req, async () => {
    if (!req.file) throw httpError(400, "اختر صورة");
    const user = req.currentUser;
    const old = user.avatar;
    user.avatar = filePaths([req.file])[0];
    await user.save();
    if (old) removeUploads([old]);
    res.json({ message: "تم تحديث الصورة", avatar: user.avatar });
  })
);

// ================= العناوين =================
// الحسابات القديمة: العنوان النصي من التسجيل يتحول لأول عنوان افتراضي
const ensureAddresses = async (user) => {
  if (!user.addresses.length && user.address) {
    user.addresses.push({
      label: "المنزل",
      line1: user.address,
      city: CITY_NAMES.includes(user.city) ? user.city : CITY_NAMES[0],
      district: user.district || "",
      isDefault: true,
    });
    await user.save();
  }
  return user.addresses;
};

const cleanAddress = (b = {}) => {
  const a = {
    label: str(b.label, 40),
    line1: str(b.line1, 160),
    details: str(b.details, 160),
    city: b.city,
    district: str(b.district, 60),
  };
  if (a.label.length < 2) throw httpError(400, "اكتب اسمًا للعنوان (مثال: المنزل)");
  if (a.line1.length < 4) throw httpError(400, "اكتب العنوان بالتفصيل (الشارع ورقم العمارة)");
  if (!CITY_NAMES.includes(a.city)) throw httpError(400, "اختر محافظة من القائمة");
  if (a.district && !CITIES[a.city].includes(a.district)) throw httpError(400, "اختر الحي من القائمة");
  const hasPoint = b.lat !== undefined && b.lat !== null && b.lat !== "";
  if (hasPoint) {
    const lat = Number(b.lat);
    const lng = Number(b.lng);
    if (!inEgypt(lat, lng)) throw httpError(400, "الموقع على الخريطة لازم يكون داخل مصر");
    a.lat = Math.round(lat * 1e6) / 1e6;
    a.lng = Math.round(lng * 1e6) / 1e6;
  } else {
    a.lat = undefined;
    a.lng = undefined;
  }
  return a;
};

// يضمن عنوانًا افتراضيًا واحدًا بالضبط
const setDefault = (user, id) => {
  user.addresses.forEach((a) => (a.isDefault = String(a._id) === String(id)));
};

const findAddress = (user, id) => {
  if (!isValidId(id)) throw httpError(400, "معرف العنوان غير صالح");
  const a = user.addresses.id(id);
  if (!a) throw httpError(404, "العنوان غير موجود");
  return a;
};

router.get("/api/user/addresses", async (req, res) => {
  res.json({ addresses: await ensureAddresses(req.currentUser) });
});

router.post("/api/user/addresses", async (req, res) => {
  const user = req.currentUser;
  await ensureAddresses(user);
  if (user.addresses.length >= MAX_ADDRESSES) throw httpError(409, `الحد الأقصى ${MAX_ADDRESSES} عناوين`);
  user.addresses.push(cleanAddress(req.body));
  const added = user.addresses[user.addresses.length - 1];
  if (user.addresses.length === 1 || req.body.isDefault === true) setDefault(user, added._id);
  await user.save();
  res.status(201).json({ message: "تمت إضافة العنوان", address: added, addresses: user.addresses });
});

router.patch("/api/user/addresses/:id", async (req, res) => {
  const user = req.currentUser;
  const a = findAddress(user, req.params.id);
  Object.assign(a, cleanAddress({ ...a.toObject(), ...req.body }));
  await user.save();
  res.json({ message: "تم تعديل العنوان", address: a, addresses: user.addresses });
});

router.patch("/api/user/addresses/:id/default", async (req, res) => {
  const user = req.currentUser;
  findAddress(user, req.params.id);
  setDefault(user, req.params.id);
  await user.save();
  res.json({ message: "تم تعيين العنوان الافتراضي", addresses: user.addresses });
});

router.delete("/api/user/addresses/:id", async (req, res) => {
  const user = req.currentUser;
  const a = findAddress(user, req.params.id);
  const wasDefault = a.isDefault;
  a.deleteOne();
  // حذف الافتراضي ← أول عنوان متبقي يصبح الافتراضي
  if (wasDefault && user.addresses.length) setDefault(user, user.addresses[0]._id);
  // العنوان النصي القديم لا يرجع تلقائيًا بعد الحذف
  if (!user.addresses.length) user.address = "";
  await user.save();
  res.json({ message: "تم حذف العنوان", addresses: user.addresses });
});

// ================= ملخص الحساب =================
router.get("/api/me/summary", async (req, res) => {
  const user = req.currentUser;
  const id = String(user._id);
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const orders = await serviceModel.find({ requesterId: id }).select("status createdAt completedAt").lean();
  const count = (fn) => orders.filter(fn).length;
  const createdThisMonth = count((o) => o.createdAt >= monthStart);
  const completedThisMonth = count((o) => o.status === "completed" && o.completedAt >= monthStart);
  // مستوى النشاط: طلب = 25 نقطة، طلب مكتمل = 25 إضافية (حد أقصى 100)
  const activity = Math.min(100, createdThisMonth * 25 + completedThisMonth * 25);

  res.json({
    completed: count((o) => o.status === "completed"),
    inProgress: count((o) => ["scheduled", "in_progress"].includes(o.status)),
    open: count((o) => o.status === "open"),
    addresses: (await ensureAddresses(user)).length,
    memberSince: user.createdAt,
    month: {
      created: createdThisMonth,
      completed: completedThisMonth,
      activity,
      level: activity >= 75 ? "ممتاز" : activity >= 40 ? "جيد" : activity > 0 ? "بداية جيدة" : "لا يوجد نشاط",
    },
  });
});

module.exports = router;
module.exports.safeUser = safeUser;
