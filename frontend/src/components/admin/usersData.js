import { downloadCsv } from "./helpers.jsx";

const tabList = [
  { key: "all", name: "الكل" },
  { key: "clients", name: "العملاء" },
  { key: "pros", name: "المهنيون المعتمدون" },
  { key: "pending", name: "المهنيون تحت التحقق" },
  { key: "supervisors", name: "المشرفون" },
];

const statusColor = {
  green: "bg-emerald-50 text-emerald-600",
  amber: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600",
};

const actionText = {
  suspend: "إيقاف حساب",
  penalize: "تطبيق عقوبة على",
  approve: "اعتماد",
  reject: "رفض",
  unban: "فك الحظر عن",
};

const actionResult = {
  suspend: { status: "موقوف", statusType: "red" },
  penalize: { status: "عليه عقوبة", statusType: "amber" },
  approve: { status: "نشط وفعال", statusType: "green" },
  reject: { status: "مرفوض", statusType: "red" },
  unban: { status: "نشط وفعال", statusType: "green" },
};

const kindText = {
  clients: "عميل",
  pros: "فني",
  pending: "فني جديد",
  supervisors: "مشرف",
};

const exportUsersCsv = (list) => {
  const head = [
    "الاسم",
    "الدور",
    "التخصص",
    "الجوال",
    "البريد",
    "الرصيد",
    "الحالة",
    "المنطقة",
  ];
  const rows = list.map((u) => [
    u.name,
    u.roleText,
    u.job,
    u.phone,
    u.email,
    u.balance,
    u.status,
    u.area,
  ]);
  downloadCsv("users.csv", head, rows);
  return list.length;
};

export {
  tabList,
  statusColor,
  actionText,
  actionResult,
  kindText,
  exportUsersCsv,
};
