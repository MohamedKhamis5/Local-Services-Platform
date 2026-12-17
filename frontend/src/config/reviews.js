// نصوص التقييمات المشتركة (النموذج + الملخص + القائمة)
export const STAR_LABELS = ["", "سيئ", "مقبول", "جيد", "جيد جدًا", "ممتاز"];

// التقييمات الفرعية في نموذج العميل وملخص المهني
export const REVIEW_CRITERIA = [
  { key: "punctuality", label: "الالتزام بالموعد" },
  { key: "quality", label: "جودة العمل" },
  { key: "value", label: "القيمة مقابل السعر" },
];

export const REVIEW_TABS = [
  { key: "all", label: "الكل" },
  { key: "top", label: "الأعلى تقييمًا" },
  { key: "photos", label: "المرفقة بصور" },
];

export const REVIEW_SORTS = [
  { key: "newest", label: "الأحدث أولًا" },
  { key: "highest", label: "الأعلى تقييمًا" },
  { key: "lowest", label: "الأقل تقييمًا" },
];
