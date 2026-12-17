// لوحة الأدمن: المؤشرات العامة + إدارة المستخدمين
const router = require("express").Router();
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const mongoose = require("mongoose");
const { userModel, serviceModel, offerModel, disputeModel } = require("../db/db");
const {
  DAY,
  isPro,
  isValidId,
  toNumber,
  httpError,
  authmiddleware,
  requireRole,
  orderCode,
  formatDuration,
  fullName,
} = require("../lib/common");
const { CURRENCY, CATEGORIES, PLATFORM_FEE_PERCENT, normalizePhone } = require("../config/locale");
const { validateAccount, emailTaken } = require("./auth");

const adminOnly = [authmiddleware, requireRole("admin")];

// حالة النظام: قياس فعلي لاتصال قاعدة البيانات وزمن استجابتها ومدة تشغيل السيرفر
const systemStatus = async () => {
  const started = Date.now();
  const dbConnected = await mongoose.connection.db
    .command({ ping: 1 })
    .then(() => true)
    .catch(() => false);
  return { dbConnected, dbMs: Date.now() - started, uptime: formatDuration(process.uptime() * 1000) };
};

const STATUS_LABELS = {
  open: { text: "بانتظار العروض", type: "amber" },
  scheduled: { text: "مجدول", type: "blue" },
  in_progress: { text: "قيد التنفيذ", type: "blue" },
  completed: { text: "مكتمل", type: "green" },
  cancelled: { text: "ملغي", type: "amber" },
};
const USER_STATUSES = ["active", "pending", "suspended", "warning"];

const price = (s) => Number(s.finalPrice) || toNumber(s.budget);
const sumPrice = (list) => list.reduce((sum, s) => sum + price(s), 0);
const growth = (now, before) => (before ? Math.round(((now - before) / before) * 100) : undefined);

// ================= المؤشرات العامة =================
router.get("/api/admin/dashboard", adminOnly, async (req, res) => {
  const days = [7, 30, 90].includes(Number(req.query.days)) ? Number(req.query.days) : 30;
  const since = new Date(Date.now() - days * DAY);
  const prevSince = new Date(since.getTime() - days * DAY);

  const [users, periodServices, prevServices, allServices, pendingOffers, resolvedDisputes] =
    await Promise.all([
      userModel.find().select("-password").lean(),
      serviceModel.find({ createdAt: { $gte: since } }).sort({ createdAt: -1 }).lean(),
      serviceModel.find({ createdAt: { $gte: prevSince, $lt: since } }).lean(),
      serviceModel.find().select("status rating finalPrice budget paymentStatus updatedAt").lean(),
      offerModel.find({ status: "pending" }).select("serviceId").lean(),
      disputeModel.find({ status: "resolved", resolvedAt: { $ne: null } }).select("createdAt resolvedAt").lean(),
    ]);

  const pros = users.filter((u) => isPro(u.role));
  const pendingPros = pros.filter((u) => u.status === "pending").length;

  const completed = periodServices.filter((s) => s.status === "completed");
  const prevCompleted = prevServices.filter((s) => s.status === "completed");
  const revenue = sumPrice(completed);

  // الطلبات النشطة حاليًا على المنصة (بغض النظر عن الفترة)
  const withOffers = new Set(pendingOffers.map((o) => o.serviceId));
  const open = allServices.filter((s) => (s.status || "open") === "open");
  const negotiating = open.filter((s) => withOffers.has(String(s._id))).length;
  const waiting = open.length - negotiating;
  const inProgress = allServices.filter((s) => ["scheduled", "in_progress"].includes(s.status)).length;
  // قرار 5: أموال الضمان = المبالغ المحجوزة فعليًا
  const escrow = sumPrice(allServices.filter((s) => s.paymentStatus === "held"));

  const rated = allServices.filter((s) => s.rating != null);
  const ratedInPeriod = rated.filter((s) => s.updatedAt >= since);
  const ratedBefore = rated.filter((s) => s.updatedAt >= prevSince && s.updatedAt < since);
  const satisfied = (list) =>
    list.length ? Math.round((list.filter((s) => s.rating >= 4).length / list.length) * 100) : undefined;
  const avgRating = rated.length
    ? (rated.reduce((a, s) => a + s.rating, 0) / rated.length).toFixed(1)
    : undefined;

  const avgResolveMs = resolvedDisputes.length
    ? resolvedDisputes.reduce((sum, d) => sum + (d.resolvedAt - d.createdAt), 0) / resolvedDisputes.length
    : 0;

  const newUsers = users.filter((u) => u.createdAt >= since).length;
  const prevUsers = users.filter((u) => u.createdAt >= prevSince && u.createdAt < since).length;

  // 7 نقاط زمنية متساوية على طول الفترة للرسم البياني
  const step = (days * DAY) / 7;
  const bins = Array.from({ length: 7 }, (_, i) => since.getTime() + i * step);
  const inBin = (date, start) => date >= start && date < start + step;
  const time = (d) => new Date(d).getTime();

  // ذروة الطلبات: أعلى يوم في الفترة
  const perDay = {};
  periodServices.forEach((s) => {
    const key = new Date(s.createdAt).toDateString();
    (perDay[key] = perDay[key] || []).push(s);
  });
  const [peakDay, peakList] = Object.entries(perDay).sort((a, b) => b[1].length - a[1].length)[0] || [];
  let peak;
  let peakDetails;
  if (peakDay) {
    const label = new Date(peakDay).toLocaleDateString("ar-EG", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    peak = `أعلى طلب مسجل: يوم ${label} بإجمالي ${peakList.length} ${peakList.length > 10 ? "طلبًا" : "طلبات"} خلال 24 ساعة`;
    const cats = {};
    peakList.forEach((s) => (cats[s.category] = (cats[s.category] || 0) + 1));
    peakDetails = Object.entries(cats)
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => `• ${CATEGORIES[k] || k}: ${n}`)
      .join("\n");
  }

  const chart = {
    labels: bins.map((d) => new Date(d).toLocaleDateString("ar-EG", { day: "numeric", month: "short" })),
    series: {
      revenue: bins.map((b) => sumPrice(completed.filter((s) => inBin(time(s.createdAt), b)))),
      orders: bins.map((b) => periodServices.filter((s) => inBin(time(s.createdAt), b)).length),
      pros: bins.map((b) => pros.filter((u) => u.createdAt && inBin(time(u.createdAt), b)).length),
    },
    peak,
    peakDetails,
  };

  const nameById = Object.fromEntries(users.map((u) => [String(u._id), fullName(u)]));

  const formattedOrders = periodServices.slice(0, 10).map((s) => {
    const label = STATUS_LABELS[s.status || "open"] || STATUS_LABELS.open;
    const escrowPaid = s.paymentStatus === "held" && s.status === "completed";
    return {
      id: orderCode(s._id),
      _id: s._id,
      client: nameById[String(s.requesterId)] || "عميل مهارتي",
      pro: s.technicianName || "بانتظار فني",
      job: s.title,
      specialty: CATEGORIES[s.category] || s.category,
      price: price(s),
      amount: price(s),
      status: escrowPaid ? "مكتمل — المبلغ محجوز" : label.text,
      type: escrowPaid ? "green" : label.type,
      note: s.description,
      date: s.createdAt,
    };
  });

  const catCounts = {};
  periodServices.forEach((s) => (catCounts[s.category] = (catCounts[s.category] || 0) + 1));

  res.json({
    currency: CURRENCY,
    totalOrders: periodServices.length,
    pendingPros,
    stats: {
      users: {
        total: users.length,
        clients: users.filter((u) => u.role === "customer").length,
        pros: pros.filter((u) => u.status !== "pending").length,
        growth: growth(newUsers, prevUsers),
      },
      orders: {
        active: waiting + negotiating + inProgress,
        inProgress,
        negotiating,
        waiting,
        growth: growth(periodServices.length, prevServices.length),
      },
      revenue: {
        total: revenue,
        commission: Math.round(revenue * PLATFORM_FEE_PERCENT) / 100,
        escrow,
        growth: growth(revenue, sumPrice(prevCompleted)),
      },
      satisfaction: {
        rate: satisfied(rated),
        rating: avgRating,
        avgResolve: formatDuration(avgResolveMs),
        growth: growth(satisfied(ratedInPeriod) || 0, satisfied(ratedBefore) || 0),
      },
    },
    chart,
    services: Object.entries(catCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([key, count]) => ({
        name: `${CATEGORIES[key] || key} (${count})`,
        count,
        percent: Math.round((count / periodServices.length) * 100),
      })),
    orders: formattedOrders,
    system: await systemStatus(),
  });
});

// ================= إدارة المستخدمين =================

// قائمة المستخدمين مع الرصيد والنشاط لكل مستخدم
router.get("/api/getusers", adminOnly, async (req, res) => {
  const [users, services, acceptedOffers, openDisputes] = await Promise.all([
    userModel.find().select("-password -fixedServices -portfolioProjects").sort({ createdAt: -1 }).lean(),
    serviceModel
      .find({ status: { $ne: "cancelled" } })
      .select("requesterId status finalPrice budget paymentStatus acceptedOfferId payoutRatio")
      .lean(),
    offerModel.find({ status: "accepted" }).select("craftsmanId").lean(),
    disputeModel
      .find({ status: { $ne: "resolved" } })
      .select("number customerId providerId escrowAmount")
      .lean(),
  ]);

  const proByOffer = Object.fromEntries(acceptedOffers.map((o) => [String(o._id), o.craftsmanId]));
  const stats = {};
  const get = (id) => (stats[id] = stats[id] || { orders: 0, jobs: 0, spent: 0, earned: 0, pending: 0 });
  const net = (s) => price(s) * (s.payoutRatio ?? 1) * (1 - PLATFORM_FEE_PERCENT / 100);

  services.forEach((s) => {
    const c = get(s.requesterId);
    c.orders += 1;
    if (s.paymentStatus === "released") c.spent += price(s);

    const proId = proByOffer[s.acceptedOfferId];
    if (!proId) return;
    const p = get(proId);
    if (s.status === "completed") p.jobs += 1;
    if (s.paymentStatus === "released") p.earned += net(s);
    else if (s.status === "completed" && ["held", "pending"].includes(s.paymentStatus)) p.pending += net(s);
  });

  const disputeByUser = {};
  openDisputes.forEach((d) => {
    disputeByUser[d.customerId] = disputeByUser[d.customerId] || d;
    disputeByUser[d.providerId] = disputeByUser[d.providerId] || d;
  });

  res.json({
    users: users.map((u) => {
      const st = stats[String(u._id)] || get(String(u._id));
      const dispute = disputeByUser[String(u._id)];
      const { documents, ...rest } = u;
      return {
        ...rest,
        // وثائق الاعتماد: الأدمن يفتحها من /api/admin/users/:id/documents/:type
        documents: { idCard: Boolean(documents?.idCard?.path), license: Boolean(documents?.license?.path) },
        activity: {
          ordersCount: st.orders,
          completedJobs: st.jobs,
          spent: Math.round(st.spent),
          balance: Math.round(st.earned),
          pendingEarnings: Math.round(st.pending),
        },
        openDispute: dispute ? { number: dispute.number, amount: dispute.escrowAmount } : null,
      };
    }),
  });
});

// إضافة مستخدم حقيقي من لوحة الأدمن (بدل الإضافة المحلية)
const KIND_ROLE = {
  clients: { role: "customer", status: "active" },
  pros: { role: "worker", status: "active" },
  pending: { role: "worker", status: "pending" },
  supervisors: { role: "admin", status: "active" },
};

router.post("/api/admin/users", adminOnly, async (req, res) => {
  const { name, phone, email, area, kind } = req.body;
  const target = KIND_ROLE[kind] || KIND_ROLE.clients;
  const [fname, ...rest] = String(name || "").trim().split(/\s+/);
  if (!fname || !rest.length) throw httpError(400, "اكتب الاسم الأول واسم العائلة");
  if (!String(area || "").trim()) throw httpError(400, "اختر المحافظة أو المدينة");

  // كلمة مرور مؤقتة تظهر للأدمن مرة واحدة ليسلّمها للمستخدم
  const tempPassword =
    typeof req.body.password === "string" && req.body.password.length >= 6
      ? req.body.password
      : crypto.randomBytes(6).toString("base64url");

  const invalid = validateAccount({ email, password: tempPassword, phone });
  if (invalid) throw httpError(400, invalid);
  if (await emailTaken(email)) throw httpError(409, "البريد الإلكتروني مستخدم من قبل");

  const user = await userModel.create({
    fname,
    lname: rest.join(" "),
    phone: normalizePhone(phone),
    city: String(area).trim(),
    email: email.trim().toLowerCase(),
    password: await bcrypt.hash(tempPassword, 10),
    ...target,
  });
  const { password: _, ...safeUser } = user.toObject();
  res.status(201).json({
    message: "تمت إضافة الحساب",
    user: safeUser,
    tempPassword: req.body.password ? undefined : tempPassword,
  });
});

router.patch("/api/admin/users/:id/status", adminOnly, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف المستخدم غير صالح");
  if (req.params.id === String(req.user.id)) throw httpError(403, "لا يمكنك تغيير حالة حسابك");
  const { status, reason } = req.body;
  // "rejected" = رفض ملف المهني: الحساب يفضل مفتوح (pending) عشان يعدّل ويعيد الإرسال
  const rejecting = status === "rejected";
  if (!rejecting && !USER_STATUSES.includes(status)) throw httpError(400, "حالة غير صالحة");

  const target = await userModel.findById(req.params.id).select("role status onboardingStatus documents");
  if (!target) throw httpError(404, "المستخدم غير موجود");
  if (rejecting && (!isPro(target.role) || target.status !== "pending")) {
    throw httpError(400, "الرفض متاح لملفات المهنيين تحت المراجعة فقط");
  }
  const update = {
    status: rejecting ? "pending" : status,
    statusReason: status === "active" ? "" : String(reason || "").trim().slice(0, 300),
  };
  // ربط قرار الأدمن بمعالج الاعتماد (شاشة 6): التفعيل = اعتماد، والإيقاف أثناء المراجعة = رفض
  if (isPro(target.role)) {
    if (rejecting) {
      update.onboardingStatus = "rejected";
    } else if (status === "active") {
      if (["submitted", "draft", "rejected", ""].includes(target.onboardingStatus)) update.onboardingStatus = "approved";
      // الشارة الذهبية لمن أرفق وثيقة عمل حر / شهادة اعتماد
      if (target.documents?.license?.path) update.goldBadge = true;
    } else if (status === "suspended" && target.onboardingStatus === "submitted") {
      update.onboardingStatus = "rejected";
    }
  }
  const updated = await userModel
    .findByIdAndUpdate(req.params.id, update, { returnDocument: "after", runValidators: true })
    .select("-password -documents");
  res.json({ user: updated });
});

module.exports = router;
