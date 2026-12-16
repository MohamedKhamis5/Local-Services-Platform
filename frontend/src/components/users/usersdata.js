const csv = (file, head, rows) => {
  const q = '"';

  const cell = (c) => {
    const t = c === undefined || c === null ? "" : String(c);
    return q + t.replace(/"/g, q + q) + q;
  };

  const lines = [head].concat(rows).map((r) => r.map(cell).join(","));

  const blob = new Blob([String.fromCharCode(65279) + lines.join("\n")], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = file;
  a.click();
  URL.revokeObjectURL(url);
};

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

const actText = {
  suspend: "إيقاف حساب",
  penalize: "تطبيق عقوبة على",
  approve: "اعتماد",
  reject: "رفض",
  unban: "فك الحظر عن",
};

const actResult = {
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

const buildStats = (list) => {
  const count = (kind) => list.filter((u) => u.kind === kind).length;

  return {
    total: list.length,
    pros: count("pros"),
    pending: count("pending"),
    restricted: list.filter((u) => u.statusType === "red").length,
  };
};

const exportUsers = (list) => {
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

  csv("users.csv", head, rows);

  return list.length;
};

export {
  tabList,
  statusColor,
  actText,
  actResult,
  kindText,
  buildStats,
  exportUsers,
};
