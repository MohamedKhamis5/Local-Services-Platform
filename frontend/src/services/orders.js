import {base} from "./api";
export const categories = {
  plumbing: "سباكة",
  electricity: "كهرباء",
  cooling: "تكييف وتبريد",
  carpentry: "نجارة",
  paint: "دهانات",
  devices: "أجهزة منزلية",
};
export const asOrder = (s, city) => ({
  ...s,
  id: s._id,
  categoryName: categories[s.category],
  urgent: new Date(s.date) - Date.now() < 86400000,
  minutesAgo: Math.floor(
    (Date.now() - new Date(s.createdAt || Date.now())) / 60000,
  ),
  budgetMin: Number(s.budget),
  budgetMax: Number(s.budget),
  distance: city && s.location.includes(city) ? 0 : 10,
  images: s.image ? [base + s.image] : [],
  time: s.date.slice(0, 10) + " • " + s.time,
  client: { name: "صاحب الطلب", rating: "", note: "عميل" },
  offers: s.offersCount || 0,
});
