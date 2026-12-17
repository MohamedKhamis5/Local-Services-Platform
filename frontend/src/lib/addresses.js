// مساعدات العناوين المحفوظة (شاشات 7 و10)
export const ADDRESS_LABELS = ["المنزل", "العمل", "بيت العيلة", "المصيف"];

export const formatAddress = (a) =>
  a ? [a.city, a.district, a.line1].filter(Boolean).join(" - ") : "";

export const hasPoint = (a) => a?.lat != null && a?.lng != null;
