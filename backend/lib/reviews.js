// منطق التقييمات المشترك بين مسار التقييم القديم (/api/orders/:id/rate) والجديد (/api/reviews)
const { userModel, serviceModel, offerModel, reviewModel } = require("../db/db");
const { isValidId, httpError, shortName } = require("./common");

const clampStars = (v, min = 1) => Math.min(5, Math.max(min, Math.round(Number(v) || 0)));
const round1 = (n) => Math.round(n * 10) / 10;

// المهني المسؤول عن الطلب (technicianId يُضبط عند قبول العرض)
const providerOf = async (service) => {
  if (service.technicianId) return String(service.technicianId);
  if (service.acceptedOfferId && isValidId(service.acceptedOfferId)) {
    const offer = await offerModel.findById(service.acceptedOfferId).select("craftsmanId").lean();
    return offer?.craftsmanId || null;
  }
  return null;
};

// يعيد حساب متوسط تقييم المهني وعدد التقييمات من جدول المراجعات
const refreshProviderRating = async (providerId) => {
  const [agg] = await reviewModel.aggregate([
    { $match: { providerId: String(providerId) } },
    { $group: { _id: null, avg: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  if (!isValidId(providerId)) return;
  await userModel.findByIdAndUpdate(providerId, {
    rating: agg ? round1(agg.avg) : 5,
    reviewsCount: agg ? agg.count : 0,
  });
};

// ينشئ تقييمًا لطلب مكتمل — شرط: صاحب الطلب + مكتمل + لم يُقيَّم قبل
const createReview = async (userId, orderId, input = {}, images = []) => {
  if (!isValidId(orderId)) throw httpError(400, "معرف الطلب غير صالح");
  const service = await serviceModel.findById(orderId);
  if (!service || String(service.requesterId) !== String(userId)) {
    throw httpError(403, "غير مصرح لك بتقييم هذا الطلب");
  }
  if (service.status !== "completed") throw httpError(409, "يمكن التقييم بعد اكتمال الطلب فقط");
  if (service.rating != null || (await reviewModel.exists({ orderId: String(service._id) }))) {
    throw httpError(409, "تم تقييم هذا الطلب من قبل");
  }
  const providerId = await providerOf(service);
  if (!providerId) throw httpError(409, "لا يوجد فني مرتبط بهذا الطلب");

  const rating = clampStars(input.rating);
  if (!(Number(input.rating) >= 1)) throw httpError(400, "اختر عدد النجوم");
  const comment = typeof input.comment === "string" ? input.comment.trim().slice(0, 1000) : "";

  const review = await reviewModel.create({
    orderId: String(service._id),
    providerId,
    customerId: String(userId),
    category: service.category,
    serviceTitle: service.title,
    rating,
    punctuality: clampStars(input.punctuality, 0),
    quality: clampStars(input.quality, 0),
    value: clampStars(input.value, 0),
    comment,
    images: images.slice(0, 3),
  });

  // نسخة على الطلب نفسه لتتوافق مع الشاشات الحالية (طلباتي، لوحة العميل)
  service.rating = rating;
  service.reviewComment = comment;
  await service.save();
  await refreshProviderRating(providerId);
  return { review, service };
};

// ملخص التقييمات: المتوسط، العدد، توزيع النجوم، المؤشرات الفرعية
const ratingSummary = async (providerId) => {
  const list = await reviewModel
    .find({ providerId: String(providerId) })
    .select("rating punctuality quality value images")
    .lean();
  const count = list.length;
  const avgOf = (key) => {
    const rated = list.filter((r) => r[key] > 0);
    return rated.length ? round1(rated.reduce((s, r) => s + r[key], 0) / rated.length) : null;
  };
  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const n = list.filter((r) => r.rating === stars).length;
    return { stars, count: n, percent: count ? Math.round((n / count) * 100) : 0 };
  });
  return {
    average: count ? avgOf("rating") : null,
    count,
    distribution,
    criteria: {
      punctuality: avgOf("punctuality"),
      quality: avgOf("quality"),
      value: avgOf("value"),
    },
    withPhotos: list.filter((r) => r.images?.length).length,
    satisfaction: count ? Math.round((list.filter((r) => r.rating >= 4).length / count) * 100) : null,
  };
};

const REVIEW_TABS = {
  all: {},
  top: { rating: { $gte: 4 } },
  photos: { "images.0": { $exists: true } },
};
const REVIEW_SORTS = {
  newest: { createdAt: -1 },
  highest: { rating: -1, createdAt: -1 },
  lowest: { rating: 1, createdAt: -1 },
};

// قائمة مراجعات مقسمة صفحات مع أسماء العملاء المختصرة
const listReviews = async (providerId, query = {}, viewerId) => {
  const filter = { providerId: String(providerId), ...(REVIEW_TABS[query.tab] || {}) };
  const limit = Math.min(20, Math.max(1, Number(query.limit) || 5));
  const total = await reviewModel.countDocuments(filter);
  const pages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(pages, Math.max(1, Number(query.page) || 1));
  const items = await reviewModel
    .find(filter)
    .sort(REVIEW_SORTS[query.sort] || REVIEW_SORTS.newest)
    .skip((page - 1) * limit)
    .limit(limit)
    .lean();

  const customers = await userModel
    .find({ _id: { $in: items.map((r) => r.customerId).filter(isValidId) } })
    .select("fname lname city district avatar")
    .lean();
  const byId = Object.fromEntries(customers.map((c) => [String(c._id), c]));
  const orders = await serviceModel
    .find({ _id: { $in: items.map((r) => r.orderId).filter(isValidId) } })
    .select("warrantyDays paymentType")
    .lean();
  const orderById = Object.fromEntries(orders.map((o) => [String(o._id), o]));

  return {
    items: items.map((r) => reviewView(r, byId[r.customerId], orderById[r.orderId], viewerId)),
    total,
    page,
    pages,
  };
};

const reviewView = (r, customer, order, viewerId) => ({
  id: String(r._id),
  customer: {
    name: shortName(customer),
    area: [customer?.city, customer?.district].filter(Boolean).join(" - "),
    avatar: customer?.avatar || "",
  },
  rating: r.rating,
  punctuality: r.punctuality,
  quality: r.quality,
  value: r.value,
  comment: r.comment,
  images: r.images,
  serviceTitle: r.serviceTitle,
  category: r.category,
  createdAt: r.createdAt,
  warrantyDays: order?.warrantyDays || 0,
  paidOnline: Boolean(order?.paymentType && order.paymentType !== "cash"),
  reply: r.reply?.text ? { text: r.reply.text, at: r.reply.at } : null,
  helpfulCount: r.helpfulBy?.length || 0,
  helpedByMe: viewerId ? (r.helpfulBy || []).includes(String(viewerId)) : false,
  reportedByMe: viewerId ? (r.reports || []).some((x) => x.userId === String(viewerId)) : false,
});

module.exports = { providerOf, refreshProviderRating, createReview, ratingSummary, listReviews };
