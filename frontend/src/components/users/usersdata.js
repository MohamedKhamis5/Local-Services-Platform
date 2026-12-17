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
  green: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  amber: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400",
  red: "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400",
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

const DAY = 24 * 60 * 60 * 1000;

const buildStats = (list) => {
  const count = (kind) => list.filter((u) => u.kind === kind).length;
  // نمو التسجيلات: آخر 30 يوم مقارنة بالـ 30 يوم اللي قبلها (كانت 8% ثابتة)
  const joinedBetween = (from, to) =>
    list.filter((u) => {
      const t = new Date(u.createdAt).getTime();
      return t >= Date.now() - from * DAY && t < Date.now() - to * DAY;
    }).length;
  const recent = joinedBetween(30, 0);
  const before = joinedBetween(60, 30);

  return {
    total: list.length,
    pros: count("pros"),
    pending: count("pending"),
    restricted: list.filter((u) => u.statusType === "red").length,
    growth: before ? Math.round(((recent - before) / before) * 100) : undefined,
  };
};

const exportUsers = (list) => {
  const head = ["الاسم", "الدور", "التخصص", "الموبايل", "البريد", "الرصيد", "الحالة", "المنطقة"];

  const rows = list.map((u) => [u.name, u.roleText, u.job, u.phone, u.email, u.balance, u.status, u.area]);

  csv("users.csv", head, rows);

  return list.length;
};

export {
  tabList,statusColor,
  actText,actResult,
  kindText,buildStats,
  exportUsers,
};