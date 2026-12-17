// إشعارات الهيدر: مفيش endpoint للإشعارات، فبتتولد من بيانات المستخدم الحقيقية
// الـ id فيه حالة الحدث نفسه، فأي جديد (عرض تاني، موعد اتغير) يرجع "غير مقروء"
import { api, isProRole, needsOnboarding } from "./api";
import { formatMoney } from "../config/locale";
import { DISPUTE_CATEGORIES } from "../config/disputes";

const DAY = 24 * 60 * 60 * 1000;
const midnight = (d) => new Date(d).setHours(0, 0, 0, 0);

// "اليوم 14:00" / "غدًا 14:00" / "الجمعة 18 ديسمبر 14:00"
const visitLabel = (date, time) => {
  if (!date) return time || "";
  const diff = Math.round((midnight(date) - midnight(Date.now())) / DAY);
  const day =
    diff === 0 ? "اليوم" : diff === 1 ? "غدًا" : new Date(date).toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });
  return [day, time].filter(Boolean).join(" ");
};

const isPast = (date) => Boolean(date) && midnight(date) < midnight(Date.now());

const offersTitle = (n) =>
  n === 1 ? "وصلك عرض سعر جديد" : n === 2 ? "وصلك عرضان جديدان" : `وصلك ${n} ${n <= 10 ? "عروض أسعار" : "عرض سعر"}`;

const orderItems = (o) => {
  const to = `/orders/${o._id}`;
  const items = [];

  if (o.dispute && o.dispute.status !== "resolved") {
    items.push({ id: `dispute:${o.dispute._id || o._id}:${o.dispute.status}`, type: "dispute", title: "بلاغك قيد المتابعة", text: o.title, at: o.updatedAt, to });
  }

  if (o.status === "open" && o.isPublished === false) {
    items.push({ id: `draft:${o._id}`, type: "order", title: "مسودة طلب لسه ما اتنشرتش", text: `${o.title} — انشرها عشان تستقبل عروض`, at: o.updatedAt, to: "/dashboard" });
  } else if (o.status === "open") {
    const pending = (o.offers || []).filter((x) => x.status === "pending");
    if (pending.length) {
      const latest = pending.reduce((a, b) => (new Date(b.createdAt) > new Date(a.createdAt) ? b : a));
      const cheapest = Math.min(...pending.map((x) => Number(x.price) || 0));
      items.push({
        id: `offers:${o._id}:${latest._id}`,
        type: "offer",
        title: offersTitle(pending.length),
        text: `${o.title} — تبدأ من ${formatMoney(cheapest)}`,
        at: latest.createdAt,
        to: pending.length > 1 ? `${to}/compare` : to,
      });
    } else {
      items.push({ id: `waiting:${o._id}`, type: "order", title: "طلبك بانتظار العروض", text: o.title, at: o.createdAt, to });
    }
  } else if (o.status === "scheduled") {
    const late = isPast(o.date);
    items.push({
      id: `visit:${o._id}:${o.date}:${o.time}:${late}`,
      type: "visit",
      title: late ? "موعد الزيارة عدّى والشغل لسه ما بدأش" : "زيارة مجدولة",
      text: [o.title, o.technicianName && `الفني ${o.technicianName}`].filter(Boolean).join(" — "),
      status: visitLabel(o.date, o.time),
      at: o.updatedAt,
      to,
    });
  } else if (o.status === "in_progress") {
    items.push({ id: `progress:${o._id}:${o.progress || 0}`, type: "order", title: `الشغل جاري — ${o.progress || 0}%`, text: [o.title, o.stageText].filter(Boolean).join(" — "), at: o.updatedAt, to });
  } else if (o.status === "completed" && o.canConfirm) {
    items.push({ id: `confirm:${o._id}`, type: "done", title: "أكّد استلام الشغل", text: `${o.title} — التأكيد بيحوّل المبلغ للفني`, at: o.completedAt, to });
  } else if (o.status === "completed" && !o.rating) {
    items.push({ id: `rate:${o._id}`, type: "review", title: "قيّم تجربتك مع الفني", text: o.title, at: o.confirmedAt || o.completedAt, to });
  }
  return items;
};

const customerSource = {
  paths: ["/api/orders/my", "/api/user/addresses"],
  build: ([orders, addresses]) => [
    ...(orders?.orders || []).flatMap(orderItems),
    ...(addresses?.addresses || [])
      .filter((a) => a.lat == null || a.lng == null)
      .map((a) => ({ id: `address:${a._id}`, type: "address", title: "عنوان محتاج تحديد على الخريطة", text: [a.label, a.city, a.district].filter(Boolean).join(" - "), status: "مطلوب إجراء", to: "/profile#addresses" })),
  ],
};

const jobItems = (j) => {
  const to = "/pro/jobs";
  const items = [];
  if (j.dispute) {
    const answered = Boolean(j.dispute.response?.text);
    items.push({ id: `job-dispute:${j.dispute._id}:${j.dispute.status}:${answered}`, type: "dispute", title: answered ? "بلاغ قيد المتابعة" : "بلاغ محتاج ردك", text: `${j.title} — ${DISPUTE_CATEGORIES[j.dispute.category] || DISPUTE_CATEGORIES.other}`, at: j.updatedAt, to });
  }
  if (j.status === "scheduled") {
    items.push({ id: `job-visit:${j._id}:${j.date}:${j.time}`, type: "visit", title: isPast(j.date) ? "موعد زيارة فات — ابدأ الشغل أو تواصل مع العميل" : "العميل قبل عرضك — زيارة مجدولة", text: [j.title, j.customer?.name].filter(Boolean).join(" — "), status: visitLabel(j.date, j.time), at: j.updatedAt, to });
  } else if (j.status === "in_progress") {
    items.push({ id: `job-progress:${j._id}`, type: "order", title: "شغل جاري — حدّث نسبة الإنجاز", text: `${j.title} — ${j.progress || 0}%`, at: j.startedAt || j.updatedAt, to });
  } else if (j.status === "completed" && j.paymentStatus === "released") {
    items.push({ id: `job-paid:${j._id}`, type: "done", title: "مستحقاتك اتحوّلت للمحفظة", text: `${j.title} — ${formatMoney(j.netEarning)}`, at: j.confirmedAt || j.completedAt, to });
  }
  return items;
};

const proSource = {
  paths: ["/api/pro/jobs", "/api/services/get", "/api/reviews/mine"],
  build: ([jobs, services, reviews], user) => [
    ...(jobs?.jobs || []).flatMap(jobItems),
    ...(services?.services || [])
      .filter((s) => !s.myOfferStatus && (!user.mainCategory || s.category === user.mainCategory))
      .slice(0, 5)
      .map((s) => ({ id: `request:${s._id}`, type: "offer", title: s.isUrgent ? "طلب عاجل في تخصصك" : "طلب جديد في تخصصك", text: [s.title, s.location].filter(Boolean).join(" — "), at: s.createdAt, to: `/submit-quote/${s._id}` })),
    ...(reviews?.items || [])
      .filter((r) => !r.reply)
      .map((r) => ({ id: `review:${r.id}`, type: "review", title: `تقييم جديد ${r.rating}/5 من ${r.customer.name}`, text: r.comment || r.serviceTitle, at: r.createdAt, to: "/reviews" })),
  ],
};

// المهني اللي لسه ما اتعمدش: حالة ملفه بس
const pendingProSource = {
  paths: [],
  build: (_, user) => {
    const base = { type: "approval", to: "/pro/onboarding" };
    if (user.onboardingStatus === "rejected") {
      return [{ ...base, id: `onboarding:rejected:${user.submittedAt}`, title: "ملفك محتاج تعديل", text: user.statusReason || "راجع الملاحظات وعدّل بياناتك وابعتها تاني", status: "مطلوب إجراء" }];
    }
    if (needsOnboarding(user)) {
      return [{ ...base, id: "onboarding:draft", title: "كمّل ملفك المهني", text: "خلّص خطوات الاعتماد عشان تقدر تقدّم عروض", status: "مطلوب إجراء" }];
    }
    return [{ ...base, id: `onboarding:submitted:${user.submittedAt}`, title: "ملفك قيد المراجعة", text: "هنراجع بياناتك ووثائقك ونبلغك بالنتيجة", at: user.submittedAt, status: user.submittedAt ? undefined : "قيد المراجعة" }];
  },
};

const adminSource = {
  paths: ["/api/getusers", "/api/admin/disputes?sort=newest"],
  build: ([users, disputes]) => [
    ...(disputes?.disputes || [])
      .filter((d) => d.status !== "resolved")
      .map((d) => ({ id: `admin-dispute:${d._id}:${d.status}`, type: "dispute", title: d.severity === "urgent" ? "نزاع عاجل محتاج قرار" : "نزاع مفتوح", text: [d.number, d.orderTitle || d.categoryText].filter(Boolean).join(" — "), at: d.createdAt, to: "/admin/disputes" })),
    ...(users?.users || [])
      .filter((u) => isProRole(u.role) && u.status === "pending" && u.onboardingStatus === "submitted")
      .map((u) => ({ id: `approve:${u._id}:${u.submittedAt}`, type: "approval", title: "مهني بانتظار الاعتماد", text: [[u.fname, u.lname].filter(Boolean).join(" "), u.specialty].filter(Boolean).join(" — "), at: u.submittedAt || u.createdAt, to: "/admin/users" })),
  ],
};

const sourceFor = (user) =>
  user.role === "admin"
    ? adminSource
    : !isProRole(user.role)
      ? customerSource
      : user.status === "pending"
        ? pendingProSource
        : proSource;

const time = (n) => (n.at ? new Date(n.at).getTime() : 0);

// يرجّع { items, failed } — failed لو كل الطلبات فشلت
export async function loadNotifications(user) {
  const { paths, build } = sourceFor(user);
  const results = await Promise.all(paths.map((p) => api(p)));
  if (paths.length && results.every((r) => !r.ok)) return { items: [], failed: true };
  const items = build(results.map((r) => (r.ok ? r.data : null)), user);
  return { items: items.sort((a, b) => time(b) - time(a)), failed: false };
}
