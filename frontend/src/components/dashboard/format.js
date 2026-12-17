// تنسيق أرقام وقيم لوحة الأدمن
const num = (v) => {
  if (v === undefined || v === null || v === "") return "-";

  return Number(v).toLocaleString("en-US");
};

const dash = (v) => {
  if (v === undefined || v === null || v === "") return "-";

  return v;
};

export { num, dash };
