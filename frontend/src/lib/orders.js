// تحويل طلب الخدمة القادم من السيرفر للشكل اللي بتعرضه صفحات المهني
// (تصفح الطلبات + تقديم عرض سعر)
import { fileUrl } from "../config/locale";
import { categoryLabel } from "../config/categories";
import { budgetLabel, orderBudget } from "../config/requests";

export const orderCode = (id) => "MH-" + String(id || "").slice(-5).toUpperCase();

export const normalizeService = (s) => {
  const budget = Number(String(s.budget || "").replace(/[^\d.]/g, "")) || 0;
  const inspection = s.budgetType === "inspection" || !budget;
  const client = s.client || {};
  const done = Number(client.completedOrders) || 0;

  return {
    id: s._id,
    _id: s._id,
    title: s.title,
    description: s.description,
    category: s.category,
    categoryName: categoryLabel(s.category),
    location: s.location || "غير محدد",
    // لا يوجد موقع جغرافي للطلبات بعد، فالمسافة لا تُعرض
    distance: null,
    budgetValue: inspection ? 0 : budget,
    budgetText: inspection ? "معاينة أولاً" : budgetLabel({ ...orderBudget(s), amount: budget }),
    urgent: Boolean(s.isUrgent),
    minutesAgo: s.createdAt
      ? Math.max(1, Math.round((Date.now() - new Date(s.createdAt).getTime()) / 60000))
      : 1,
    rawTime: s.time || "",
    time: [
      s.date && new Date(s.date).toLocaleDateString("ar-EG", { day: "numeric", month: "short" }),
      s.time,
    ]
      .filter(Boolean)
      .join(" - "),
    offers: Number(s.offersCount) || 0,
    myOfferStatus: s.myOfferStatus || null,
    client: {
      name: client.name || "عميل مهارتي",
      verified: Boolean(client.verified),
      note: done ? `${done} خدمة مكتملة` : "عميل جديد",
    },
    video: fileUrl(s.video),
    images: (s.images?.length ? s.images : s.image ? [s.image] : []).map((img) =>
      fileUrl(String(img).replace(/\\/g, "/"))
    ),
  };
};
