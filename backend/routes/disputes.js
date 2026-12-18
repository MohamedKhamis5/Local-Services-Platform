
const router = require("express").Router();
const mongoose = require("mongoose");
const { userModel, serviceModel, offerModel, disputeModel } = require("../db/db");
const {
  isValidId,
  httpError,
  transactionUnsupported,
  upload,
  filePaths,
  cleanupOnError,
  authmiddleware,
  requireRole,
  orderCode,
  formatDuration,
  fullName
} = require("../lib/common");
const { CURRENCY, CATEGORIES } = require("../config/locale");
const { disputeWindowOpen } = require("./orders");

const CATEGORY_LABELS = {
  quality: "نزاع على جودة العمل",
  no_show: "تأخر أو عدم الحضور",
  parts_cost: "خلاف على تكلفة قطع الغيار",
  deposit_refund: "طلب استرداد العربون",
  other: "مشكلة أخرى"
};
const STATUS_LABELS = {
  open: "جديد",
  investigating: "قيد التحقيق والفحص",
  awaiting_parties: "بانتظار رد الطرفين",
  resolved: "تم الفصل والإغلاق"
};
const DECISIONS = {

  refund_customer: { paymentStatus: "refunded", payoutRatio: 0, text: "استرداد كامل للعميل" },
  release_to_pro: { paymentStatus: "released", payoutRatio: 1, text: "صرف المبلغ للفني" },
  split: { paymentStatus: "released", payoutRatio: 0.5, text: "تسوية ودية (50% لكل طرف)" }
};


const createWithNumber = async (data) => {
  for (let attempt = 0; attempt < 5; attempt++) {
    const last = await disputeModel.findOne().sort({ createdAt: -1 }).select("number").lean();
    const next = (Number(String(last?.number || "").replace(/\D/g, "")) || 100) + 1 + attempt;
    try {
      return await disputeModel.create({ ...data, number: `DSP-${next}` });
    } catch (err) {
      if (err.code !== 11000) throw err;
    }
  }
  throw httpError(503, "تعذر إنشاء رقم للبلاغ، حاول مرة أخرى");
};


const disputeView = (d, { order, users = {} } = {}) => ({
  ...d,
  orderCode: orderCode(d.orderId),
  categoryText: CATEGORY_LABELS[d.category] || CATEGORY_LABELS.other,
  statusText: STATUS_LABELS[d.status],
  decisionText: DECISIONS[d.decision]?.text || "",
  customerName: fullName(users[d.customerId]) || "عميل مهارتي",
  providerName: fullName(users[d.providerId]) || order?.technicianName || "فني مهارتي",
  orderTitle: order?.title || ""
});

const loadUsers = async (ids) => {
  const list = await userModel.
  find({ _id: { $in: [...new Set(ids)].filter(isValidId) } }).
  select("fname lname phone city status rating reviewsCount specialty createdAt").
  lean();
  return Object.fromEntries(list.map((u) => [String(u._id), u]));
};

const loadOrders = async (ids) => {
  const list = await serviceModel.
  find({ _id: { $in: [...new Set(ids)].filter(isValidId) } }).
  select("title category location date time status technicianName finalPrice warrantyDays completedAt startedAt paymentStatus paymentMethod").
  lean();
  return Object.fromEntries(list.map((o) => [String(o._id), o]));
};


router.post(
  "/api/disputes",
  authmiddleware,
  requireRole("customer", "admin"),
  upload.array("evidence", 4),
  (req, res) =>
  cleanupOnError(req, async () => {
    const { orderId, category, description } = req.body;
    if (!isValidId(orderId)) throw httpError(400, "معرف الطلب غير صالح");
    if (typeof description !== "string" || description.trim().length < 10) {
      throw httpError(400, "اشرح المشكلة في 10 أحرف على الأقل");
    }

    const order = await serviceModel.findById(orderId);
    if (!order || order.requesterId !== String(req.currentUser._id)) {
      throw httpError(403, "غير مصرح لك بالإبلاغ عن هذا الطلب");
    }
    if (!disputeWindowOpen(order)) {
      throw httpError(409, "يمكن الإبلاغ أثناء التنفيذ أو خلال 30 يومًا من إنهاء العمل فقط");
    }
    const active = await disputeModel.exists({ orderId, status: { $ne: "resolved" } });
    if (active) throw httpError(409, "يوجد بلاغ مفتوح على هذا الطلب بالفعل");

    const offer =
    order.acceptedOfferId && isValidId(order.acceptedOfferId) ?
    await offerModel.findById(order.acceptedOfferId).select("craftsmanId").lean() :
    null;
    const providerId = order.technicianId || offer?.craftsmanId;
    if (!providerId) throw httpError(409, "لا يوجد فني مرتبط بهذا الطلب");

    const cat = CATEGORY_LABELS[category] ? category : "other";
    const dispute = await createWithNumber({
      orderId,
      customerId: order.requesterId,
      providerId,
      category: cat,
      description: description.trim(),
      evidence: filePaths(req.files),
      severity: cat === "no_show" || order.status === "in_progress" ? "urgent" : "normal",
      escrowAmount: Number(order.finalPrice) || 0
    });


    if (order.paymentStatus === "pending") {
      order.stageText = "تم فتح بلاغ على الطلب وجارٍ مراجعته";
      await order.save();
    }

    res.status(201).json({ message: "تم إرسال البلاغ وسيتواصل معك فريق الفض", dispute });
  })
);


router.get("/api/disputes/mine", authmiddleware, async (req, res) => {
  const me = String(req.user.id);
  const disputes = await disputeModel.
  find({ $or: [{ customerId: me }, { providerId: me }] }).
  sort({ createdAt: -1 }).
  lean();
  const [orders, users] = await Promise.all([
  loadOrders(disputes.map((d) => d.orderId)),
  loadUsers(disputes.flatMap((d) => [d.customerId, d.providerId]))]
  );
  res.json({
    disputes: disputes.map((d) => ({
      ...disputeView(d, { order: orders[d.orderId], users }),
      side: d.customerId === me ? "customer" : "provider"
    }))
  });
});


router.post(
  "/api/disputes/:id/response",
  authmiddleware,
  requireRole("pro"),
  upload.array("evidence", 4),
  (req, res) =>
  cleanupOnError(req, async () => {
    if (!isValidId(req.params.id)) throw httpError(400, "معرف البلاغ غير صالح");
    const dispute = await disputeModel.findById(req.params.id);
    if (!dispute || dispute.providerId !== String(req.currentUser._id)) {
      throw httpError(403, "هذا البلاغ ليس موجهًا لك");
    }
    if (dispute.status === "resolved") throw httpError(409, "تم إغلاق البلاغ بالفعل");
    const text = String(req.body.text || "").trim();
    if (text.length < 10) throw httpError(400, "اكتب ردك في 10 أحرف على الأقل");

    dispute.response = {
      text: text.slice(0, 2000),
      evidence: [...(dispute.response?.evidence || []), ...filePaths(req.files)].slice(0, 8),
      at: new Date()
    };
    if (dispute.status === "open") dispute.status = "investigating";
    await dispute.save();
    res.json({ message: "تم إرسال ردك لفريق الفض", dispute });
  })
);


const adminOnly = [authmiddleware, requireRole("admin")];

router.get("/api/admin/disputes", adminOnly, async (req, res) => {
  const all = await disputeModel.find().sort({ createdAt: -1 }).lean();
  const [orders, users] = await Promise.all([
  loadOrders(all.map((d) => d.orderId)),
  loadUsers(all.flatMap((d) => [d.customerId, d.providerId]))]
  );

  const counts = { all: all.length };
  Object.keys(STATUS_LABELS).forEach((s) => counts[s] = all.filter((d) => d.status === s).length);
  const categoryCounts = {};
  Object.keys(CATEGORY_LABELS).forEach(
    (c) => categoryCounts[c] = all.filter((d) => d.category === c && d.status !== "resolved").length
  );

  const active = all.filter((d) => d.status !== "resolved");
  const resolved = all.filter((d) => d.status === "resolved" && d.resolvedAt);
  const avgCloseMs = resolved.length ?
  resolved.reduce((sum, d) => sum + (new Date(d.resolvedAt) - new Date(d.createdAt)), 0) / resolved.length :
  0;

  let list = all;
  if (STATUS_LABELS[req.query.status]) list = list.filter((d) => d.status === req.query.status);
  if (CATEGORY_LABELS[req.query.category]) list = list.filter((d) => d.category === req.query.category);
  if (req.query.user && isValidId(req.query.user)) {
    list = list.filter((d) => d.customerId === req.query.user || d.providerId === req.query.user);
  }
  if (req.query.sort !== "newest") {

    const rank = (d) => d.status === "resolved" ? 2 : d.severity === "urgent" ? 0 : 1;
    list = [...list].sort((a, b) => rank(a) - rank(b));
  }

  res.json({
    currency: CURRENCY,
    disputes: list.map((d) => disputeView(d, { order: orders[d.orderId], users })),
    counts,
    categoryCounts,
    categories: CATEGORY_LABELS,
    stats: {
      open: active.length,
      urgent: active.filter((d) => d.severity === "urgent").length,
      avgClose: formatDuration(avgCloseMs)
    }
  });
});

router.get("/api/admin/disputes/:id", adminOnly, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف البلاغ غير صالح");
  const dispute = await disputeModel.findById(req.params.id).lean();
  if (!dispute) throw httpError(404, "البلاغ غير موجود");

  const [orders, users] = await Promise.all([
  loadOrders([dispute.orderId]),
  loadUsers([dispute.customerId, dispute.providerId])]
  );
  const order = orders[dispute.orderId] || null;
  const customer = users[dispute.customerId];
  const provider = users[dispute.providerId];


  const report = [];
  if (order?.completedAt) {
    const daysAfter = Math.round((new Date(dispute.createdAt) - new Date(order.completedAt)) / 86400000);
    report.push(
      daysAfter <= 0 ?
      "البلاغ مُقدَّم في يوم إنهاء العمل نفسه." :
      `البلاغ مُقدَّم بعد ${daysAfter} يوم من إنهاء العمل (ضمن مهلة الـ 30 يومًا).`
    );
  } else if (order?.status === "in_progress") {
    report.push("البلاغ مُقدَّم أثناء تنفيذ العمل.");
  }
  report.push(
    dispute.evidence.length ?
    `أرفق العميل ${dispute.evidence.length} دليل.` :
    "لم يرفق العميل أي أدلة."
  );
  report.push(
    dispute.response?.at ?
    `رد الفني بعد ${formatDuration(new Date(dispute.response.at) - new Date(dispute.createdAt)) || "دقائق"} وأرفق ${dispute.response.evidence.length} دليل.` :
    "لم يرد الفني على البلاغ بعد."
  );
  if (order?.warrantyDays) {
    report.push(`العمل مشمول بضمان ${order.warrantyDays} يوم من الفني.`);
  }

  res.json({
    currency: CURRENCY,
    dispute: disputeView(dispute, { order, users }),
    order: order && {
      ...order,
      code: orderCode(order._id),
      categoryText: CATEGORIES[order.category] || order.category,
      warrantyActive:
      order.warrantyDays > 0 && (
      !order.completedAt ||
      Date.now() - new Date(order.completedAt).getTime() <= order.warrantyDays * 86400000)
    },
    customer: customer && {
      id: String(customer._id),
      name: fullName(customer),
      city: customer.city,
      verified: customer.status === "active"
    },
    provider: provider && {
      id: String(provider._id),
      name: fullName(provider),
      specialty: provider.specialty,
      rating: provider.rating,
      reviewsCount: provider.reviewsCount,
      status: provider.status
    },
    report
  });
});

router.patch("/api/admin/disputes/:id/status", adminOnly, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف البلاغ غير صالح");
  const { status } = req.body;
  if (!["open", "investigating", "awaiting_parties"].includes(status)) {
    throw httpError(400, "استخدم الحكم النهائي لإغلاق البلاغ");
  }
  const dispute = await disputeModel.findOneAndUpdate(
    { _id: req.params.id, status: { $ne: "resolved" } },
    { status },
    { returnDocument: "after" }
  );
  if (!dispute) throw httpError(409, "البلاغ غير موجود أو مغلق");
  res.json({ dispute });
});


router.patch("/api/admin/disputes/:id/resolve", adminOnly, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف البلاغ غير صالح");
  const { decision, notes } = req.body;
  const outcome = DECISIONS[decision];
  if (!outcome) throw httpError(400, "اختر قرارًا صالحًا");

  const session = await mongoose.startSession();
  let resolvedDispute;
  const now = new Date();
  try {
    await session.withTransaction(async () => {
      const dispute = await disputeModel.findOneAndUpdate(
        { _id: req.params.id, status: { $ne: "resolved" } },
        {
          $set: {
            status: "resolved",
            decision,
            adminNotes: String(notes || "").trim().slice(0, 2000),
            resolvedBy: String(req.currentUser._id),
            resolvedAt: now
          }
        },
        { returnDocument: "after", runValidators: true, session }
      );
      if (!dispute) {
        const existing = await disputeModel.findById(req.params.id).select("_id").session(session).lean();
        throw existing ?
        httpError(409, "تم الفصل في هذا البلاغ من قبل") :
        httpError(404, "البلاغ غير موجود");
      }

      const order = await serviceModel.findById(dispute.orderId).session(session);
      if (!order) throw httpError(409, "الطلب المرتبط بالبلاغ غير موجود");

      order.paymentStatus = outcome.paymentStatus;
      order.payoutRatio = outcome.payoutRatio;
      order.stageText = `تم الفصل في البلاغ: ${outcome.text}`;
      if (outcome.paymentStatus === "released") order.confirmedAt = order.confirmedAt || now;

      if (order.status === "in_progress") {
        order.status = outcome.paymentStatus === "refunded" ? "cancelled" : "completed";
        if (order.status === "completed") order.completedAt = now;
      }
      await order.save({ session });
      resolvedDispute = dispute;
    });
  } catch (error) {
    if (transactionUnsupported(error)) {
      throw httpError(503, "تعذر اعتماد الحكم بأمان؛ قاعدة البيانات لا تدعم المعاملات المطلوبة", { expose: true });
    }
    throw error;
  } finally {
    await session.endSession();
  }

  res.json({ message: `تم اعتماد الحكم: ${outcome.text}`, dispute: resolvedDispute });
});

module.exports = router;