// خيارات طلب الخدمة (شاشتا 9 و10) — متزامنة مع parseBudget و TIME_SLOTS في backend/routes/orders.js
import { formatMoney } from "./locale";

// نطاقات الميزانية بالجنيه المصري
export const BUDGET_PRESETS = [
  { key: "lt300", label: "أقل من 300 ج.م", type: "range", min: 0, max: 300 },
  { key: "300-700", label: "300 – 700 ج.م", type: "range", min: 300, max: 700 },
  { key: "700-1500", label: "700 – 1500 ج.م", type: "range", min: 700, max: 1500 },
  { key: "inspection", label: "معاينة أولًا", type: "inspection", min: 0, max: 0 },
];

export const TIME_SLOTS = [
  { key: "morning", title: "صباحًا", sub: "9 ص - 12 م" },
  { key: "noon", title: "ظهرًا", sub: "1 م - 4 م" },
  { key: "evening", title: "مساءً", sub: "5 م - 9 م" },
  { key: "urgent", title: "طارئة", sub: "خلال ساعة", urgent: true },
];

export const slotLabel = (key) => {
  const s = TIME_SLOTS.find((t) => t.key === key);
  return s ? `${s.title} (${s.sub})` : "";
};

// { type, min, max, amount } ← نص للعرض
export const budgetLabel = (b) => {
  if (!b) return "غير محدد";
  if (b.type === "inspection") return "معاينة أولًا";
  if (b.type === "range") return b.min ? `${formatMoney(b.min)} – ${formatMoney(b.max)}` : `حتى ${formatMoney(b.max)}`;
  return Number(b.amount) > 0 ? formatMoney(b.amount) : "غير محدد";
};

// ميزانية طلب محفوظ ← نفس الشكل
export const orderBudget = (o) => ({
  type: o.budgetType || "fixed",
  min: o.budgetMin || 0,
  max: o.budgetMax || Number(o.budget) || 0,
  amount: Number(o.budget) || 0,
});

// الشكل ← حقول الإرسال للباك إند
export const budgetPayload = (b) =>
  b.type === "inspection"
    ? { budgetType: "inspection", budget: "0" }
    : b.type === "range"
      ? { budgetType: "range", budgetMin: String(b.min), budgetMax: String(b.max), budget: String(b.max) }
      : { budgetType: "fixed", budget: String(b.amount) };
