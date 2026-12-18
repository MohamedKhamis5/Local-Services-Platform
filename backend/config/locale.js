


const CURRENCY = "ج.م";
const CURRENCY_CODE = "EGP";


const EG_MOBILE = /^01[0125]\d{8}$/;


const normalizePhone = (value) => {
  let digits = String(value ?? "").replace(/[^\d]/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(4);else
  if (digits.startsWith("20") && digits.length === 12) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("1")) digits = "0" + digits;
  return digits;
};
const isEgyptianMobile = (value) => EG_MOBILE.test(normalizePhone(value));


const CATEGORIES = {
  plumbing: "سباكة وتمديدات صحية",
  electricity: "كهرباء وإنارة",
  cooling: "تكييف وتبريد",
  carpentry: "نجارة وأثاث",
  paint: "نقاشة ودهانات",
  devices: "أجهزة منزلية",
  cleaning: "تنظيف منازل",
  gardening: "حدائق وتنسيق"
};
const CATEGORY_KEYS = Object.keys(CATEGORIES);


const CITIES = {
  القاهرة: ["مدينة نصر", "مصر الجديدة", "المعادي", "التجمع الخامس", "شبرا", "وسط البلد"],
  الجيزة: ["الدقي", "المهندسين", "الهرم", "فيصل", "الشيخ زايد", "6 أكتوبر"],
  الإسكندرية: ["سموحة", "سيدي جابر", "ميامي", "العجمي", "المنتزه", "محطة الرمل"],
  دمياط: ["دمياط الجديدة", "رأس البر", "كفر سعد", "فارسكور", "الزرقا"]
};
const CITY_NAMES = Object.keys(CITIES);


const PAYMENT_METHODS = {
  meeza: "بطاقة ميزة",
  card: "بطاقة ائتمانية",
  wallet: "محفظة إلكترونية",
  cash: "الدفع عند إتمام العمل"
};

const PLATFORM_FEE_PERCENT = 5;
const DAILY_OFFERS_LIMIT = 10;
const DISPUTE_WINDOW_DAYS = 30;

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
  DISPUTE_WINDOW_DAYS
};