// تصنيفات وحالات النزاعات — متزامنة مع backend/routes/disputes.js
export const DISPUTE_CATEGORIES = {
  quality: "نزاع على جودة العمل",
  no_show: "تأخر أو عدم الحضور",
  parts_cost: "خلاف على تكلفة قطع الغيار",
  deposit_refund: "طلب استرداد العربون",
  other: "مشكلة أخرى",
};

export const DISPUTE_STATUS = {
  open: { text: "جديد", cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  investigating: { text: "قيد التحقيق", cls: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  awaiting_parties: { text: "بانتظار رد الطرفين", cls: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400" },
  resolved: { text: "تم الفصل", cls: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
};

export const DISPUTE_DECISIONS = {
  refund_customer: "استرداد كامل للعميل",
  release_to_pro: "صرف المبلغ للفني",
  split: "تسوية ودية (50% لكل طرف)",
};
