// تسجيل الحسابات والدخول والخروج
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { userModel } = require("../db/db");
const { authmiddleware, optionalAuth } = require("../lib/common");
const { cookieOptions } = require("../lib/security");
const { normalizePhone, isEgyptianMobile } = require("../config/locale");

// يُستخدم في التسجيل وفي إضافة مستخدم من لوحة الأدمن
const validateAccount = ({ email, password, phone }) => {
  if (typeof email !== "string" || !email.includes("@")) {
    return "أدخل بريدًا إلكترونيًا صحيحًا";
  }
  if (typeof password !== "string" || password.length < 6) {
    return "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
  }
  if (!isEgyptianMobile(phone)) {
    return "أدخل رقم موبايل مصري صحيح (010 / 011 / 012 / 015)";
  }
  return null;
};

const emailTaken = (email) =>
  userModel.exists({ email: email.trim() }).collation({ locale: "en", strength: 2 });

router.post("/api/user/register", async (req, res) => {
  const { fname, lname, phone, city, district, address, email, bdate, password } = req.body;
  // لا يمكن لأي شخص أن يسجل نفسه كأدمن
  const role = ["customer", "worker"].includes(req.body.role) ? req.body.role : "customer";

  const invalid = validateAccount({ email, password, phone });
  if (invalid) return res.status(400).json({ message: invalid });

  if (await emailTaken(email)) {
    return res.status(409).json({ message: "البريد الإلكتروني مستخدم من قبل" });
  }

  try {
    const user = await userModel.create({
      fname,
      lname,
      phone: normalizePhone(phone),
      city,
      district: typeof district === "string" ? district.trim() : "",
      address: typeof address === "string" ? address.trim() : "",
      notifyEnabled: req.body.notifyEnabled !== false && req.body.notifyEnabled !== "false",
      email: email.trim().toLowerCase(),
      bdate: bdate || undefined,
      password: await bcrypt.hash(password, 10),
      role,
      // الحرفي الجديد ينتظر اعتماد الأدمن (قرار 9)
      status: role === "worker" ? "pending" : "active",
      onboardingStatus: role === "worker" ? "draft" : "",
    });
    const { password: _, ...safeUser } = user.toObject();
    return res.status(201).json({ message: "User Created !", user: safeUser });
  } catch (err) {
    if (err.code == 11000) {
      return res.status(409).json({ message: "البريد الإلكتروني مستخدم من قبل" });
    }
    if (err.name === "ValidationError" || err.name === "CastError") {
      return res.status(400).json({ message: "تأكد من إدخال جميع البيانات المطلوبة" });
    }
    throw err;
  }
});

router.post("/api/user/login", async (req, res) => {
  // identifier = البريد أو رقم الموبايل (email مقبول للتوافق مع الواجهات القديمة)
  const email = req.body.identifier ?? req.body.email;
  const { password } = req.body;
  const remember = req.body.remember === true || req.body.remember === "true" || req.body.remember === "on";
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "أدخل البريد وكلمة المرور" });
  }

  // الدخول بالبريد (غير حساس لحالة الأحرف) أو برقم الموبايل المصري
  let user = null;
  if (email.includes("@")) {
    user = await userModel.findOne({ email: email.trim() }).collation({ locale: "en", strength: 2 });
  } else if (isEgyptianMobile(email)) {
    // الرقم غير فريد في الحسابات القديمة: نختار الحساب الذي تطابق كلمة مروره
    const matches = await userModel.find({ phone: normalizePhone(email) }).limit(5);
    for (const candidate of matches) {
      if (await bcrypt.compare(password, candidate.password)) {
        user = candidate;
        break;
      }
    }
  }
  const isMatch = user && (await bcrypt.compare(password, user.password));
  if (!isMatch) {
    return res.status(401).json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
  }
  if (user.status === "suspended") {
    return res.status(403).json({ message: "هذا الحساب موقوف" });
  }
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: remember ? "30d" : "1d",
  });
  // "تذكر هذا الجهاز لمدة 30 يومًا"
  res.cookie("token", token, { ...cookieOptions, maxAge: (remember ? 30 : 1) * 24 * 60 * 60 * 1000 });
  return res
    .status(200)
    .json({
      message: "Signed In Succefully cookie created",
      role: user.role,
      status: user.status,
      // المهني الجديد يتوجه لمعالج الاعتماد (شاشة 6)
      onboardingStatus: user.onboardingStatus || "",
    });
});

// جلسة الزائر الحالي: الزائر بيرجعله user: null بدل 401 (يتنادى مع كل فتح للموقع)
router.get("/api/session", optionalAuth, async (req, res) => {
  const user = req.user ? await userModel.findById(req.user.id).select("-password") : null;
  res.json({ user: user && require("./account").safeUser(user) });
});

router.get("/api/me", authmiddleware, async (req, res) => {
  const user = await userModel.findById(req.user.id).select("-password");
  if (!user) return res.status(404).json({ message: "user not found" });
  // مسارات الوثائق الخاصة لا تخرج للواجهة
  res.status(200).json({ user: require("./account").safeUser(user), message: "User is authenticated", isAuth: true });
});

router.get("/api/user/logout", (req, res) => {
  res.clearCookie("token", cookieOptions);
  return res.status(200).json({ message: "Logged out successfully" });
});

module.exports = router;
module.exports.validateAccount = validateAccount;
module.exports.emailTaken = emailTaken;
