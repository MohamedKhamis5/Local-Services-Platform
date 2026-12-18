

const cors = require("cors");
const helmet = require("helmet");
const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const { normalizePhone } = require("../config/locale");

const isProd = process.env.NODE_ENV === "production";


const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173").
split(",").
map((url) => url.trim().replace(/\/+$/, "")).
filter(Boolean);



const crossSite = process.env.CROSS_SITE_COOKIES ? process.env.CROSS_SITE_COOKIES === "true" : isProd;

const cookieOptions = {
  httpOnly: true,
  secure: crossSite || isProd,
  sameSite: crossSite ? "none" : "lax"
};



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
  ...options
});

const MINUTE = 60 * 1000;
const apiLimiter = limiter({ windowMs: MINUTE, limit: 600 });
const registerLimiter = limiter({ windowMs: 60 * MINUTE, limit: 50 });


const loginLimiter = limiter({
  windowMs: 15 * MINUTE,
  limit: 10,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => {
    const id = String(req.body?.identifier ?? req.body?.email ?? "").trim().toLowerCase();
    return `${ipKeyGenerator(req.ip)}|${id.includes("@") ? id : normalizePhone(id)}`;
  },
  message: { message: "محاولات دخول كتير غلط، حاول تاني بعد ربع ساعة" }
});


const applySecurity = (app) => {

  if (isProd) app.set("trust proxy", 1);
  if (isProd && !process.env.CLIENT_URL) {
    console.warn("CLIENT_URL is missing: the deployed frontend will be blocked by CORS");
  }
  app.use(
    helmet({

      contentSecurityPolicy: false,

      crossOriginResourcePolicy: { policy: "cross-origin" }
    })
  );
  app.use(cors({ origin: allowedOrigins, credentials: true }));
  app.use(checkOrigin);
};


const applyRateLimits = (app) => {
  app.use("/api", apiLimiter);
  app.use("/api/user/login", loginLimiter);
  app.use("/api/user/register", registerLimiter);
};

module.exports = { cookieOptions, applySecurity, applyRateLimits };