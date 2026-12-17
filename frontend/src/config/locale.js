// إعدادات التوطين للفرونت إند — مصر
// ⚠️ متزامن مع backend/config/locale.js
import { API_BASE } from "../lib/api";

export const CURRENCY = "ج.م";

// الصور المرفوعة تُحفظ كمسار نسبي "uploads/xxx.jpg"
export const fileUrl = (path) => {
  if (!path) return "";
  if (/^(https?:|blob:|data:)/.test(path)) return path;
  return `${API_BASE}/${String(path).replace(/\\/g, "/").replace(/^\/+/, "")}`;
};

// أرقام الموبايل المصرية: 010 / 011 / 012 / 015 + 8 أرقام
export const PHONE_PLACEHOLDER = "01012345678";
export const normalizePhone = (value) => {
  let digits = String(value ?? "").replace(/[^\d]/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(4);
  else if (digits.startsWith("20") && digits.length === 12) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("1")) digits = "0" + digits;
  return digits;
};
export const isEgyptianMobile = (value) => /^01[0125]\d{8}$/.test(normalizePhone(value));

// المحافظات والمناطق المغطاة
export const CITIES = {
  القاهرة: ["مدينة نصر", "مصر الجديدة", "المعادي", "التجمع الخامس", "شبرا", "وسط البلد"],
  الجيزة: ["الدقي", "المهندسين", "الهرم", "فيصل", "الشيخ زايد", "6 أكتوبر"],
  الإسكندرية: ["سموحة", "سيدي جابر", "ميامي", "العجمي", "المنتزه", "محطة الرمل"],
  دمياط: ["دمياط الجديدة", "رأس البر", "كفر سعد", "فارسكور", "الزرقا"],
};
export const CITY_NAMES = Object.keys(CITIES);

// مراكز المحافظات على الخريطة (Leaflet + OpenStreetMap — قرار 4)
export const CITY_COORDS = {
  القاهرة: [30.0444, 31.2357],
  الجيزة: [30.0131, 31.2089],
  الإسكندرية: [31.2001, 29.9187],
  دمياط: [31.4165, 31.8133],
};
// حدود مصر التقريبية (نفس تحقق الباك إند)
export const inEgypt = (lat, lng) => lat >= 21.5 && lat <= 32 && lng >= 24.5 && lng <= 37.5;

// طرق الدفع (قرار 5: محاكاة بدون بوابة حقيقية)
export const PAYMENT_METHODS = {
  meeza: "بطاقة ميزة",
  card: "بطاقة ائتمانية",
  wallet: "محفظة إلكترونية",
  cash: "الدفع عند إتمام العمل",
};

export const PAYMENT_STATUS = {
  none: { text: "لم يتم الدفع", cls: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" },
  pending: { text: "الدفع عند الإنجاز", cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  held: { text: "محجوز بضمان مهارتي", cls: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  released: { text: "تم التحويل للفني", cls: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  refunded: { text: "تم الاسترداد", cls: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400" },
};

export const PLATFORM_FEE_PERCENT = 5;
export const DAILY_OFFERS_LIMIT = 10;
export const DISPUTE_WINDOW_DAYS = 30;

export const formatMoney = (value) =>
  `${Number(value || 0).toLocaleString("ar-EG", { maximumFractionDigits: 2 })} ${CURRENCY}`;

export const formatDate = (value, opts = { day: "numeric", month: "long", year: "numeric" }) =>
  value ? new Date(value).toLocaleDateString("ar-EG", opts) : "";

// "منذ 25 دقيقة"
export const timeAgo = (value) => {
  if (!value) return "";
  const minutes = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 1) return "الآن";
  if (minutes < 60) return `منذ ${minutes} دقيقة`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `منذ ${hours} ساعة`;
  const days = Math.round(hours / 24);
  return `منذ ${days} يوم`;
};
