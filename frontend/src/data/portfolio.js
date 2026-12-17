// بيانات تجريبية تظهر فقط لو السيرفر مش متاح (وضع العرض بدون اتصال)
// url فاضي = مفيش صورة لسه، فبيظهر مكانها مربع رمادي
import { CATEGORIES } from "../config/categories";

// نفس التصنيفات الـ 8 الموحدة في المنصة
export const portfolioCategories = CATEGORIES.map((c) => ({ key: c.key, name: c.label }));

// ألوان الشارة اللي فوق يمين الكارت
export const badgeColors = {
  orange: "bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400",
  sky: "bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400",
  slate: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
};
