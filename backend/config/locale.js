// إعدادات التوطين للباك اند — مصر
// ⚠️ متزامن مع frontend/src/config/locale.js و frontend/src/config/categories.js

const CURRENCY = "ج.م";
const CURRENCY_CODE = "EGP";

// أرقام الموبايل المصرية: 010 / 011 / 012 / 015 + 8 أرقام
const EG_MOBILE = /^01[0125]\d{8}$/;

// يحوّل "+20 10 1234 5678" أو "0020101..." إلى "01012345678"
const normalizePhone = (value) => {
  let digits = String(value ?? "").replace(/[^\d]/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(4);
  else if (digits.startsWith("20") && digits.length === 12) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("1")) digits = "0" + digits;
  return digits;
};
const isEgyptianMobile = (value) => EG_MOBILE.test(normalizePhone(value));

// التصنيفات الثمانية المعتمدة (قرار 2)
const CATEGORIES = {
  plumbing: "سباكة وتمديدات صحية",
  electricity: "كهرباء وإنارة",
  cooling: "تكييف وتبريد",
  carpentry: "نجارة وأثاث",
  paint: "نقاشة ودهانات",
  devices: "أجهزة منزلية",
  cleaning: "تنظيف منازل",
  gardening: "حدائق وتنسيق",
};
const CATEGORY_KEYS = Object.keys(CATEGORIES);

// المحافظات والمناطق المغطاة (تظهر في التسجيل وإضافة المستخدمين والفلاتر)
const CITIES = {
  القاهرة: ["مدينة نصر", "مصر الجديدة", "المعادي", "التجمع الخامس", "شبرا", "وسط البلد"],
  الجيزة: ["الدقي", "المهندسين", "الهرم", "فيصل", "الشيخ زايد", "6 أكتوبر"],
  الإسكندرية: ["سموحة", "سيدي جابر", "ميامي", "العجمي", "المنتزه", "محطة الرمل"],
  دمياط: ["دمياط الجديدة", "رأس البر", "كفر سعد", "فارسكور", "الزرقا"],
};
const CITY_NAMES = Object.keys(CITIES);

// طرق الدفع (قرار 5: محاكاة بالحالات بدون بوابة حقيقية)
const PAYMENT_METHODS = {
  meeza: "بطاقة ميزة",
  card: "بطاقة ائتمانية",
  wallet: "محفظة إلكترونية",
  cash: "الدفع عند إتمام العمل",
};

const PLATFORM_FEE_PERCENT = 5;
const DAILY_OFFERS_LIMIT = 10; // قرار 10
const DISPUTE_WINDOW_DAYS = 30; // قرار 16

module.exports = {
  CURRENCY,
  CURRENCY_CODE,
  normalizePhone,
  isEgyptianMobile,
  CATEGORIES,
  CATEGORY_KEYS,
  CITIES,
  CITY_NAMES,
  PAYMENT_METHODS,
  PLATFORM_FEE_PERCENT,
  DAILY_OFFERS_LIMIT,
  DISPUTE_WINDOW_DAYS,
};
