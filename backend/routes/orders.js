// طلبات الخدمة (العميل) + عروض الأسعار + دورة حياة الطلب من جهة العميل
const router = require("express").Router();
const { userModel, serviceModel, offerModel, disputeModel } = require("../db/db");
const {
  DAY,
  isPro,
  isValidId,
  toNumber,
  httpError,
  upload,
  uploadMedia,
  filePaths,
  cleanupOnError,
  authmiddleware,
  optionalAuth,
  requireRole,
  shortName,
} = require("../lib/common");
const {
  PAYMENT_METHODS,
  DAILY_OFFERS_LIMIT,
  DISPUTE_WINDOW_DAYS,
} = require("../config/locale");
const { createReview } = require("../lib/reviews");

// ================= مساعدات =================

// هل ما زال العميل يقدر يفتح نزاعًا على الطلب؟ (قرار 16: خلال 30 يومًا من الإنهاء)
const disputeWindowOpen = (s) => {
  if (s.status === "in_progress") return true;
  if (s.status !== "completed") return false;
  const doneAt = new Date(s.completedAt || s.updatedAt).getTime();
  return Date.now() - doneAt <= DISPUTE_WINDOW_DAYS * DAY;
};

// آخر نزاع لكل طلب { orderId: { _id, number, status } }
const disputesByOrder = async (orderIds) => {
  const list = await disputeModel
    .find({ orderId: { $in: orderIds.map(String) } })
    .sort({ createdAt: -1 })
    .select("orderId number status decision")
    .lean();
  const map = {};
  list.forEach((d) => {
    if (!map[d.orderId]) map[d.orderId] = d;
  });
  return map;
};

const withLifecycle = (s, dispute) => ({
  dispute: dispute || null,
  canReport: disputeWindowOpen(s) && (!dispute || dispute.status === "resolved"),
  // العميل يؤكد الإنهاء ليتحرر المبلغ المحجوز للمهني
  canConfirm:
    s.status === "completed" &&
    ["held", "pending"].includes(s.paymentStatus) &&
    (!dispute || dispute.status === "resolved"),
});

// بيانات العميل العامة كما يراها المهني (بدون هاتف أو عنوان تفصيلي)
const clientsInfo = async (requesterIds) => {
  const ids = [...new Set(requesterIds.map(String))].filter(isValidId);
  const [users, completed] = await Promise.all([
    userModel.find({ _id: { $in: ids } }).select("fname lname city status").lean(),
    serviceModel.aggregate([
      { $match: { requesterId: { $in: ids }, status: "completed" } },
      { $group: { _id: "$requesterId", count: { $sum: 1 } } },
    ]),
  ]);
  const counts = Object.fromEntries(completed.map((c) => [c._id, c.count]));
  return Object.fromEntries(
    users.map((u) => [
      String(u._id),
      {
        name: shortName(u),
        city: u.city || "",
        verified: u.status === "active",
        completedOrders: counts[String(u._id)] || 0,
      },
    ])
  );
};

// العنوان التفصيلي والإحداثيات لا تظهر إلا لصاحب الطلب والأدمن والمهني المقبول —
// باقي المهنيين والزوار يشوفوا المحافظة والحي فقط
const hideExactAddress = (s) => {
  const snap = s.addressSnapshot;
  const area = snap?.city
    ? [snap.city, snap.district]
    : String(s.location || "").split(" - ").slice(0, 2);
  const { addressSnapshot: _hidden, ...rest } = s;
  return { ...rest, location: area.filter(Boolean).join(" - ") };
};

// الميزانية: معاينة أولًا (0) | نطاق (budgetMin–budgetMax) | مبلغ محدد
// budget (نص) يفضل موجود للتوافق مع شاشات التصفح والأدمن = الحد الأعلى
const parseBudget = (body) => {
  const negotiable = body.negotiable === undefined ? true : String(body.negotiable) !== "false";
  const inspection = body.budgetType === "inspection" || /معاينة/.test(String(body.budget ?? ""));
  if (inspection) return { budget: "0", budgetType: "inspection", budgetMin: 0, budgetMax: 0, negotiable };
  if (body.budgetType === "range") {
    const min = toNumber(body.budgetMin);
    const max = toNumber(body.budgetMax);
    if (!(max > 0) || min > max) throw httpError(400, "نطاق الميزانية غير صحيح");
    return { budget: String(max), budgetType: "range", budgetMin: min, budgetMax: max, negotiable };
  }
  const value = toNumber(body.budget);
  if (!(value > 0)) throw httpError(400, "أدخل ميزانية صحيحة");
  return { budget: String(value), budgetType: "fixed", budgetMin: value, budgetMax: value, negotiable };
};

// الفترات الزمنية الثابتة (شاشة 10) — "طارئة" تضبط الأولوية عاجل (قرار 11)
const TIME_SLOTS = {
  morning: "صباحًا (9 ص - 12 م)",
  noon: "ظهرًا (1 م - 4 م)",
  evening: "مساءً (5 م - 9 م)",
  urgent: "طارئ (خلال ساعة)",
};
const parseSchedule = (body) => {
  const out = {};
  if (TIME_SLOTS[body.timeSlot]) {
    out.timeSlot = body.timeSlot;
    out.time = TIME_SLOTS[body.timeSlot];
    out.isUrgent = body.timeSlot === "urgent" || String(body.isUrgent) === "true";
  } else {
    if (body.time !== undefined) out.time = String(body.time).slice(0, 60) || "فوري";
    if (body.isUrgent !== undefined) out.isUrgent = String(body.isUrgent) === "true";
  }
  if (body.date) {
    if (Number.isNaN(Date.parse(body.date))) throw httpError(400, "تاريخ الزيارة غير صحيح");
    out.date = body.date;
  }
  return out;
};

// عنوان محفوظ ← نسخة ثابتة داخل الطلب + نص الموقع
const addressFields = (user, addressId) => {
  if (!addressId) return {};
  const a = isValidId(addressId) ? user.addresses.id(addressId) : null;
  if (!a) throw httpError(400, "العنوان المختار غير موجود");
  return {
    location: [a.city, a.district, a.line1].filter(Boolean).join(" - "),
    addressSnapshot: { label: a.label, line1: a.line1, details: a.details, city: a.city, district: a.district, lat: a.lat, lng: a.lng },
  };
};

const mediaFields = uploadMedia.fields([
  { name: "images", maxCount: 5 },
  { name: "video", maxCount: 1 },
]);
// صور + فيديو بحد أقصى 5 ملفات مجتمعة
const splitMedia = (req) => {
  const images = filePaths(req.files?.images || []);
  const video = filePaths(req.files?.video || [])[0] || "";
  const badVideo = (req.files?.images || []).some((f) => f.mimetype === "video/mp4");
  const badImage = (req.files?.video || []).some((f) => f.mimetype !== "video/mp4");
  if (badVideo || badImage) throw httpError(400, "ارفع الصور في خانة الصور والفيديو في خانة الفيديو");
  if (images.length + (video ? 1 : 0) > 5) throw httpError(400, "الحد الأقصى 5 ملفات");
  return { images, video };
};

// ================= إنشاء وعرض الطلبات =================
router.post(
  "/api/services/post",
  authmiddleware,
  requireRole("customer", "admin"),
  mediaFields,
  (req, res) =>
    cleanupOnError(req, async () => {
      const { title, category, description, location, notes, isPublished } = req.body;
      const { images, video } = splitMedia(req);
      const schedule = parseSchedule(req.body);

      const service = await serviceModel.create({
        requesterId: String(req.user.id),
        title,
        category,
        description,
        image: images[0] || "",
        images,
        video,
        ...parseBudget(req.body),
        date: Date.now(),
        time: "فوري",
        ...schedule,
        location,
        ...addressFields(req.currentUser, req.body.addressId),
        notes: notes || "",
        isPublished: isPublished === undefined ? true : String(isPublished) !== "false",
      });
      res.status(201).json({ message: "Service Created Succefully", service });
    })
);

// الطلبات المفتوحة والمنشورة (لصفحة تصفح الطلبات للمهني)
router.get("/api/services/get", optionalAuth, async (req, res) => {
  const services = await serviceModel
    .find({ isPublished: { $ne: false }, status: "open" })
    .sort({ createdAt: -1 })
    .lean();
  const ids = services.map((s) => String(s._id));
  const [pendingOffers, myOffers, clients] = await Promise.all([
    offerModel.find({ serviceId: { $in: ids }, status: "pending" }).select("serviceId").lean(),
    req.user
      ? offerModel
          .find({ serviceId: { $in: ids }, craftsmanId: String(req.user.id) })
          .select("serviceId status")
          .lean()
      : [],
    clientsInfo(services.map((s) => s.requesterId)),
  ]);
  const counts = {};
  pendingOffers.forEach((o) => (counts[o.serviceId] = (counts[o.serviceId] || 0) + 1));
  const mine = Object.fromEntries(myOffers.map((o) => [o.serviceId, o.status]));

  res.status(200).json({
    services: services.map((s) => ({
      ...hideExactAddress(s),
      offersCount: counts[String(s._id)] || 0,
      myOfferStatus: mine[String(s._id)] || null,
      client: clients[s.requesterId] || { name: "عميل مهارتي", completedOrders: 0 },
    })),
  });
});

router.get("/api/services/getbyuser/:id", authmiddleware, async (req, res) => {
  if (String(req.user.id) !== req.params.id && req.user.role !== "admin") {
    return res.status(403).json({ message: "غير مصرح لك" });
  }
  const services = await serviceModel.find({ requesterId: req.params.id }).sort({ createdAt: -1 });
  res.status(200).json({ message: "Success", services });
});

// ================= عروض الأسعار =================

// إضافة عرض سعر من حرفي (لصفحة SubmitQuote) — يقبل JSON أو multipart مع صور
router.post(
  "/api/offers",
  authmiddleware,
  requireRole("pro"),
  upload.array("images", 3),
  (req, res) =>
    cleanupOnError(req, async () => {
      const craftsman = req.currentUser;
      const { serviceId, price, labor, parts, warranty, message, availability, visitTime, duration } =
        req.body;

      // قرار 9: المهني غير المعتمد لا يقدم عروض
      if (!["active", "warning"].includes(craftsman.status)) {
        throw httpError(403, "حسابك قيد المراجعة من الإدارة، يمكنك تقديم العروض بعد اعتماده");
      }
      if (!isValidId(serviceId)) throw httpError(400, "معرف الطلب غير صالح");
      if (!(Number(price) > 0)) throw httpError(400, "أدخل سعرًا صحيحًا");
      if (typeof message !== "string" || !message.trim()) {
        throw httpError(400, "اكتب رسالة العرض للعميل");
      }
      if (visitTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(visitTime)) {
        throw httpError(400, "صيغة موعد الحضور غير صحيحة");
      }

      const service = await serviceModel.findById(serviceId);
      if (!service) throw httpError(404, "الطلب غير موجود");
      if (service.status !== "open" || service.isPublished === false) {
        throw httpError(409, "الطلب لم يعد متاحًا لاستقبال العروض");
      }
      if (service.requesterId === String(craftsman._id)) {
        throw httpError(403, "لا يمكنك تقديم عرض على طلبك");
      }
      const already = await offerModel.exists({
        serviceId: String(service._id),
        craftsmanId: String(craftsman._id),
        status: "pending",
      });
      if (already) throw httpError(409, "لديك عرض قيد الانتظار على هذا الطلب");

      // قرار 10: حد يومي للعروض
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      const todayCount = await offerModel.countDocuments({
        craftsmanId: String(craftsman._id),
        createdAt: { $gte: startOfDay },
      });
      if (todayCount >= DAILY_OFFERS_LIMIT) {
        throw httpError(429, `وصلت للحد اليومي للعروض (${DAILY_OFFERS_LIMIT} عروض)`);
      }

      // موعد الحضور = تاريخ الطلب + الساعة المقترحة
      let arrivalAt;
      if (visitTime && service.date) {
        const [h, m] = visitTime.split(":").map(Number);
        arrivalAt = new Date(service.date);
        arrivalAt.setHours(h, m, 0, 0);
      }

      const offer = await offerModel.create({
        serviceId: String(service._id),
        serviceTitle: service.title,
        craftsmanId: String(craftsman._id),
        craftsmanName: `${craftsman.fname} ${craftsman.lname}`.trim(),
        craftsmanSpecialty: craftsman.specialty || "فني صيانة",
        craftsmanRating: craftsman.rating || 5,
        reviewsCount: craftsman.reviewsCount || 0,
        price: Number(price),
        labor: Number(labor) || 0,
        parts: Number(parts) || 0,
        warranty: Number(warranty) || 30,
        message: message.trim(),
        availability: availability || "متاح اليوم",
        visitTime: visitTime || "",
        arrivalAt,
        duration: Number(duration) || 0,
        commitInvoice: String(req.body.commitInvoice) === "true",
        images: filePaths(req.files),
      });

      res.status(201).json({ message: "تم إرسال العرض بنجاح", offer });
    })
);

// قبول عرض سعر وحفظ بيانات تأكيد الحجز من صفحة Checkout
router.patch("/api/offers/:offerId/accept", authmiddleware, async (req, res) => {
  if (!isValidId(req.params.offerId)) throw httpError(400, "معرف العرض غير صالح");
  const offer = await offerModel.findById(req.params.offerId);
  if (!offer) throw httpError(404, "العرض غير موجود");

  const service = await serviceModel.findById(offer.serviceId);
  if (!service || String(service.requesterId) !== String(req.user.id)) {
    throw httpError(403, "غير مصرح لك بقبول هذا العرض");
  }
  if (offer.status !== "pending" || service.status !== "open") {
    throw httpError(409, "هذا العرض أو الطلب لم يعد متاحًا");
  }

  const { visitDate, visitTime, notes, location } = req.body || {};
  // قرار 5: محاكاة الدفع — الدفع الإلكتروني يُحجز، والنقدي يُسدد بعد العمل
  const paymentType = PAYMENT_METHODS[req.body?.paymentType] ? req.body.paymentType : "cash";

  offer.status = "accepted";
  await offer.save();

  await offerModel.updateMany(
    { serviceId: offer.serviceId, _id: { $ne: offer._id }, status: "pending" },
    { $set: { status: "rejected" } }
  );

  Object.assign(service, {
    status: "scheduled",
    acceptedOfferId: String(offer._id),
    technicianId: offer.craftsmanId,
    technicianName: offer.craftsmanName,
    technicianSpecialty: offer.craftsmanSpecialty,
    technicianRating: offer.craftsmanRating,
    technicianReviews: offer.reviewsCount,
    finalPrice: offer.price,
    warrantyDays: offer.warranty || 0,
    progress: 0,
    stageText: "تم تأكيد الحجز وبانتظار زيارة الفني",
    paymentType,
    paymentMethod: PAYMENT_METHODS[paymentType],
    paymentStatus: paymentType === "cash" ? "pending" : "held",
  });
  if (visitDate) service.date = visitDate;
  if (visitTime) service.time = visitTime;
  if (notes !== undefined) service.notes = notes;
  if (location && location !== service.location) {
    service.location = location;
    // العنوان اتغير كتابةً وقت الدفع ← النقطة القديمة على الخريطة مبقتش صحيحة
    service.addressSnapshot = undefined;
  }

  await service.save();

  res.status(200).json({ message: "تم قبول العرض بنجاح", offer, service });
});

// ================= لوحة تحكم العميل =================
router.get("/api/dashboard/customer", authmiddleware, async (req, res) => {
  const userId = String(req.user.id);
  const allServices = await serviceModel.find({ requesterId: userId }).sort({ createdAt: -1 });

  const serviceIds = allServices.map((s) => String(s._id));
  const allOffers = await offerModel
    .find({ serviceId: { $in: serviceIds } })
    .sort({ createdAt: -1 });

  const activeStatuses = ["open", "scheduled", "in_progress"];
  const activeServices = allServices.filter((s) => activeStatuses.includes(s.status || "open"));
  const completedServices = allServices.filter((s) => s.status === "completed");
  const pendingOffers = allOffers.filter((o) => o.status === "pending");

  const lowestOfferPrice =
    pendingOffers.length > 0 ? Math.min(...pendingOffers.map((o) => Number(o.price) || 0)) : 0;

  const totalSpent = completedServices.reduce(
    (sum, s) => sum + (Number(s.finalPrice) || toNumber(s.budget)),
    0
  );

  const ratedServices = completedServices.filter((s) => s.rating != null);
  const avgRating =
    ratedServices.length > 0
      ? (ratedServices.reduce((sum, s) => sum + s.rating, 0) / ratedServices.length).toFixed(1)
      : "5.0";

  const closed = allServices.filter((s) => ["completed", "cancelled"].includes(s.status));
  const successRate = closed.length
    ? Math.round((completedServices.length / closed.length) * 100)
    : 100;

  // أقرب زيارة مجدولة (تاريخ حقيقي بدل النص)
  const scheduledService = activeServices
    .filter((s) => s.status === "scheduled")
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const me = await userModel.findById(userId).select("city district addresses").lean();
  const defaultAddress = (me?.addresses || []).find((a) => a.isDefault);

  const activeRequests = activeServices.slice(0, 5).map((service) => ({
    ...service.toObject(),
    offersCount: pendingOffers.filter((o) => o.serviceId === String(service._id)).length,
  }));

  res.status(200).json({
    stats: {
      activeCount: activeServices.length,
      completedCount: completedServices.length,
      successRate,
      avgRating,
      pendingOffersCount: pendingOffers.length,
      lowestOfferPrice,
      totalSpent,
      inProgressCount: allServices.filter((s) => s.status === "in_progress").length,
      nextAppointmentText: scheduledService
        ? `موعد مجدول: ${scheduledService.time}`
        : "لا توجد زيارات مجدولة حالياً",
      nextAppointment: scheduledService
        ? {
            orderId: String(scheduledService._id),
            title: scheduledService.title,
            date: scheduledService.date,
            time: scheduledService.time,
            technicianName: scheduledService.technicianName,
          }
        : null,
      completedThisMonth: completedServices.filter((s) => s.completedAt >= monthStart).length,
      draftsCount: activeServices.filter((s) => s.isPublished === false).length,
    },
    area: {
      city: defaultAddress?.city || me?.city || "",
      district: defaultAddress?.district || me?.district || "",
    },
    activeRequests,
    pendingOffers,
  });
});

// ================= طلباتي =================
router.get("/api/orders/my", authmiddleware, async (req, res) => {
  const userId = String(req.user.id);
  const services = await serviceModel.find({ requesterId: userId }).sort({ createdAt: -1 });

  const serviceIds = services.map((s) => String(s._id));
  const [offers, disputes] = await Promise.all([
    offerModel.find({ serviceId: { $in: serviceIds } }).sort({ price: 1 }),
    disputesByOrder(serviceIds),
  ]);

  const ordersWithOffers = services.map((service) => {
    const id = String(service._id);
    const serviceOffers = offers.filter((o) => o.serviceId === id && o.status !== "rejected");
    const prices = serviceOffers.map((o) => Number(o.price) || 0);

    return {
      ...service.toObject(),
      ...withLifecycle(service, disputes[id]),
      offers: serviceOffers,
      offersCount: serviceOffers.filter((o) => o.status === "pending").length,
      minOfferPrice: prices.length ? Math.min(...prices) : 0,
      maxOfferPrice: prices.length ? Math.max(...prices) : 0,
      avgOfferPrice: prices.length
        ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
        : 0,
    };
  });

  res.status(200).json({ orders: ordersWithOffers });
});

// إلغاء طلب لم يبدأ تنفيذه بعد
// تعديل طلب مفتوح أو مسودة (زر "تعديل" في لوحة العميل) — JSON بدون ملفات
router.patch("/api/orders/:id", authmiddleware, requireRole("customer", "admin"), async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الطلب غير صالح");
  const service = await serviceModel.findById(req.params.id);
  if (!service || String(service.requesterId) !== String(req.user.id)) {
    throw httpError(403, "غير مصرح لك بتعديل هذا الطلب");
  }
  if (service.status !== "open") throw httpError(409, "يمكن تعديل الطلب قبل قبول أي عرض فقط");
  const b = req.body || {};
  if (b.title !== undefined) {
    if (String(b.title).trim().length < 3) throw httpError(400, "عنوان الطلب قصير جدًا");
    service.title = String(b.title).trim().slice(0, 120);
  }
  if (b.description !== undefined) {
    if (String(b.description).trim().length < 5) throw httpError(400, "اكتب وصفًا للمشكلة");
    service.description = String(b.description).trim().slice(0, 500);
  }
  if (b.category !== undefined) service.category = b.category;
  if (b.budgetType !== undefined || b.budget !== undefined) Object.assign(service, parseBudget(b));
  Object.assign(service, parseSchedule(b), addressFields(req.currentUser, b.addressId));
  if (b.location !== undefined && !b.addressId) {
    const text = String(b.location).trim().slice(0, 200);
    if (text !== service.location) service.addressSnapshot = undefined;
    service.location = text;
  }
  if (b.isPublished !== undefined) service.isPublished = String(b.isPublished) !== "false";
  await service.save();
  res.json({ message: "تم حفظ تعديلات الطلب", service });
});

router.patch("/api/orders/:id/cancel", authmiddleware, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الطلب غير صالح");
  const service = await serviceModel.findById(req.params.id);
  if (!service || String(service.requesterId) !== String(req.user.id)) {
    throw httpError(403, "غير مصرح لك بتعديل هذا الطلب");
  }
  if (!["open", "scheduled"].includes(service.status || "open")) {
    throw httpError(409, "لا يمكن إلغاء طلب بدأ تنفيذه أو اكتمل أو ملغي");
  }
  service.status = "cancelled";
  service.stageText = "تم إلغاء الطلب";
  // المبلغ المحجوز يرجع للعميل
  if (service.paymentStatus === "held") service.paymentStatus = "refunded";
  await service.save();
  await offerModel.updateMany(
    { serviceId: String(service._id), status: "pending" },
    { $set: { status: "rejected" } }
  );
  res.status(200).json({ message: "تم إلغاء الطلب", service });
});

// العميل يؤكد إنهاء العمل ← يتحرر المبلغ المحجوز للمهني
router.patch("/api/orders/:id/confirm-completion", authmiddleware, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الطلب غير صالح");
  const service = await serviceModel.findById(req.params.id);
  if (!service || String(service.requesterId) !== String(req.user.id)) {
    throw httpError(403, "غير مصرح لك");
  }
  const dispute = (await disputesByOrder([service._id]))[String(service._id)];
  if (!withLifecycle(service, dispute).canConfirm) {
    throw httpError(409, "لا يمكن تأكيد الإنهاء في حالة الطلب الحالية");
  }
  service.paymentStatus = "released";
  service.confirmedAt = new Date();
  await service.save();
  res.status(200).json({ message: "تم تأكيد إنهاء العمل وتحويل المستحقات للفني", service });
});

// تقييم الفني بعد اكتمال الطلب (المسار القديم — يُنشئ مراجعة في جدول التقييمات)
// الواجهة الجديدة تستخدم POST /api/reviews (تقييمات فرعية + صور)
router.patch("/api/orders/:id/rate", authmiddleware, async (req, res) => {
  const { service } = await createReview(req.user.id, req.params.id, {
    rating: req.body.rating,
    comment: req.body.reviewComment,
  });
  res.status(200).json({ message: "تم حفظ التقييم بنجاح", service });
});

// تفاصيل طلب واحد بكل عروضه (لصفحات /orders/:id و /submit-quote/:id و /checkout)
router.get("/api/orders/:id", authmiddleware, async (req, res) => {
  if (!isValidId(req.params.id)) throw httpError(400, "معرف الطلب غير صالح");

  const service = await serviceModel.findById(req.params.id);
  if (!service) throw httpError(404, "الطلب غير موجود");

  const currentUser = await userModel.findById(req.user.id).select("role");
  const isOwner = String(service.requesterId) === String(req.user.id);
  const isAdmin = currentUser?.role === "admin";
  const isCraftsman = currentUser && isPro(currentUser.role);

  if (!isOwner && !isAdmin && !isCraftsman) {
    throw httpError(403, "غير مصرح لك بعرض تفاصيل هذا الطلب");
  }

  // الحرفي يرى عروضه فقط وليس أسعار المنافسين
  const filter = { serviceId: String(service._id) };
  if (!isOwner && !isAdmin) filter.craftsmanId = String(req.user.id);

  const id = String(service._id);
  const [offers, offersCount, clients, disputes] = await Promise.all([
    offerModel.find(filter).sort({ craftsmanRating: -1, price: 1 }),
    offerModel.countDocuments({ serviceId: id, status: "pending" }),
    clientsInfo([service.requesterId]),
    disputesByOrder([id]),
  ]);

  const isAssigned = String(service.technicianId || "") === String(req.user.id);
  const full = service.toObject();
  res.status(200).json({
    order: {
      ...(isOwner || isAdmin || isAssigned ? full : hideExactAddress(full)),
      ...withLifecycle(service, disputes[id]),
      offersCount,
      client: clients[service.requesterId] || null,
    },
    offers,
  });
});

module.exports = router;
module.exports.disputeWindowOpen = disputeWindowOpen;
