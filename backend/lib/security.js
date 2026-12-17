// إعدادات الرفع والأمان: الدومينات المسموحة، الكوكي، الـ headers، وحدود الطلبات
// محليًا (من غير NODE_ENV=production) كل حاجة شغالة زي الأول
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const { normalizePhone } = require("../config/locale");

const isProd = process.env.NODE_ENV === "production";

// CLIENT_URL: دومين الفرونت، أو أكتر من دومين بينهم فاصلة (من غير / في الآخر)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

// الفرونت والباك على دومينين مختلفين (Vercel + Railway) ← الكوكي لازم None + Secure
// الافتراضي: مفعّل في الـ production. CROSS_SITE_COOKIES=false لو الاتنين على نفس الدومين الأساسي
const crossSite = process.env.CROSS_SITE_COOKIES ? process.env.CROSS_SITE_COOKIES === "true" : isProd;

const cookieOptions = {
  httpOnly: true,
  secure: crossSite || isProd,
  sameSite: crossSite ? "none" : "lax",
};

// مع SameSite=None المتصفح بيبعت الكوكي من أي موقع، والـ CORS بيمنع قراءة الرد بس مش تنفيذ الطلب،
// فأي طلب بيغيّر بيانات من دومين غير مسموح بيترفض هنا (حماية CSRF)
const SAFE_METHODS = ["GET", "HEAD", "OPTIONS"];
const checkOrigin = (req, res, next) => {
  const { origin } = req.headers;
  if (SAFE_METHODS.includes(req.method) || !origin || allowedOrigins.includes(origin)) return next();
  res.status(403).json({ message: "الطلب من مصدر غير مسموح" });
};

const limiter = (options) =>
  rateLimit({
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "طلبات كتير في وقت قصير، استنى شوية وحاول تاني" },
    ...options,
  });

const MINUTE = 60 * 1000;
const apiLimiter = limiter({ windowMs: MINUTE, limit: 600 });
const registerLimiter = limiter({ windowMs: 60 * MINUTE, limit: 50 });

// 10 محاولات دخول فاشلة كل ربع ساعة لنفس الحساب من نفس الجهاز (الدخول الناجح مش محسوب)
const loginLimiter = limiter({
  windowMs: 15 * MINUTE,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => {
    const id = String(req.body?.identifier ?? req.body?.email ?? "").trim().toLowerCase();
    return `${ipKeyGenerator(req.ip)}|${id.includes("@") ? id : normalizePhone(id)}`;
  },
  message: { message: "محاولات دخول كتير غلط، حاول تاني بعد ربع ساعة" },
});

// يتنادى قبل الـ routes
const applySecurity = (app) => {
  // الاستضافة بتحط السيرفر ورا proxy: من غيره req.ip و req.secure بيبقوا بتوع الـ proxy
  if (isProd) app.set("trust proxy", 1);
  if (isProd && !process.env.CLIENT_URL) {
    console.warn("CLIENT_URL is missing: the deployed frontend will be blocked by CORS");
  }
  app.use(
    helmet({
      // السيرفر بيرجّع JSON وملفات بس، والـ CSP ممكن يمنع عرض وثائق الـ PDF
      contentSecurityPolicy: false,
      // الفرونت على دومين تاني وبيعرض الصور من /uploads
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );
  app.use(cors({ origin: allowedOrigins, credentials: true }));
  app.use(checkOrigin);
};

// بعد قراءة الـ body (حد الدخول محتاج البريد أو الموبايل)
const applyRateLimits = (app) => {
  app.use("/api", apiLimiter);
  app.use("/api/user/login", loginLimiter);
  app.use("/api/user/register", registerLimiter);
};

module.exports = { cookieOptions, applySecurity, applyRateLimits };
