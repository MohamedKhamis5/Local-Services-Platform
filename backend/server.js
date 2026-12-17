require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const multer = require("multer");
const { conn } = require("./db/db");
const { UPLOADS_DIR } = require("./lib/common"); // بيعمل فولدر uploads لو مش موجود
const { applySecurity, applyRateLimits } = require("./lib/security");

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing (backend/.env or the hosting environment variables)");
  process.exit(1);
}

const app = express();

applySecurity(app);

// فحص الاستضافة إن السيرفر شغال (قبل حدود الطلبات)
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use("/uploads", express.static(UPLOADS_DIR));
applyRateLimits(app);

// ================= ROUTES =================
// كل ملف مسؤول عن جزء من المنصة — نفس مسارات الـ API القديمة بدون تغيير
app.use(require("./routes/meta")); //      /api/categories, /api/config
app.use(require("./routes/auth")); //      /api/user/*, /api/me
app.use(require("./routes/account")); //   /api/user/profile|avatar|addresses, /api/me/summary
app.use(require("./routes/onboarding")); // /api/pro/onboarding, /api/pro/documents (وثائق خاصة)
app.use(require("./routes/orders")); //    /api/services/*, /api/offers/*, /api/orders/*, /api/dashboard/customer
app.use(require("./routes/pro")); //       /api/pro/*
app.use(require("./routes/providers")); // /api/providers/*, /api/catalog, /api/stats/public (عامة)
app.use(require("./routes/reviews")); //   /api/reviews/*
app.use(require("./routes/disputes")); //  /api/disputes/*, /api/admin/disputes/*
app.use(require("./routes/admin")); //     /api/admin/*, /api/getusers

app.use("/api", (req, res) => res.status(404).json({ message: "المسار غير موجود" }));

// ================= ERRORS =================
// Express 5 يمرّر أخطاء الدوال async إلى هنا تلقائيًا
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "حجم الصورة أكبر من الحد المسموح"
          : "تحقق من عدد الصور المرفوعة",
    });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "بيانات الطلب غير صالحة" });
  }
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: "تأكد من صحة البيانات المرسلة" });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: "البيانات مسجلة من قبل" });
  }
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status < 500 ? err.message : "تعذر تنفيذ العملية" });
});

// ================= START SERVER =================
const run = async () => {
  try {
    await conn();
    app.listen(PORT, () => console.log(`Maharty API ready on port ${PORT}`));
  } catch (err) {
    console.error("MongoDB connection failed. Check MONGO_URI:", err.message);
    process.exit(1);
  }
};

if (require.main === module) run();

module.exports = app;
