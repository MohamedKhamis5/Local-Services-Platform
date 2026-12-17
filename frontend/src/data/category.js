// وصف التصنيفات الثمانية الموحدة (قرار 2) — الرئيسية وصفحة الاستكشاف
// عدد المهنيين لكل تصنيف يأتي من GET /api/stats/public (لا أرقام ثابتة)
import { CATEGORIES } from "../config/categories";

export const CATEGORY_DESC = {
  plumbing: "إصلاح التسريبات وتركيب وصيانة الأدوات الصحية والسخانات",
  electricity: "تركيب وصيانة الكهرباء والإضاءة ولوحات التوزيع",
  cooling: "تركيب وصيانة وتنظيف التكييفات وشحن الفريون",
  carpentry: "تصنيع وتركيب وإصلاح الأثاث والأبواب والمطابخ الخشبية",
  paint: "دهان الحوائط والديكورات وتجديد الشقق والمكاتب",
  devices: "صيانة الغسالات والثلاجات والبوتاجازات والسخانات",
  cleaning: "تنظيف عميق للشقق والفلل والمكاتب بعد التشطيب",
  gardening: "تنسيق الحدائق وقص النجيل وتركيب شبكات الري",
};

const categories = CATEGORIES.map((c) => ({
  key: c.key,
  title: c.label,
  Icon: c.icon,
  color: c.color,
  description: CATEGORY_DESC[c.key],
}));

export default categories;
