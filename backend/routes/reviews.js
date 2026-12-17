// التقييمات والمراجعات (شاشة 4): إضافة تقييم، صفحة تقييمات المهني، الرد، "مفيد"، الإبلاغ
const router = require("express").Router();
const { reviewModel } = require("../db/db");
const {
  isValidId,
  httpError,
  upload,
  filePaths,
  cleanupOnError,
  authmiddleware,
  requireRole,
} = require("../lib/common");
const { createReview, ratingSummary, listReviews } = require("../lib/reviews");

const loadReview = async (id) => {
  if (!isValidId(id)) throw httpError(400, "معرف التقييم غير صالح");
  const review = await reviewModel.findById(id);
  if (!review) throw httpError(404, "التقييم غير موجود");
  return review;
};

// إضافة تقييم لطلب مكتمل (multipart: orderId, rating, punctuality, quality, value, comment, images ≤ 3)
router.post(
  "/api/reviews",
  authmiddleware,
  requireRole("customer"),
  upload.array("images", 3),
  (req, res) =>
    cleanupOnError(req, async () => {
      const { review } = await createReview(
        req.currentUser._id,
        req.body.orderId,
        req.body,
        filePaths(req.files)
      );
      res.status(201).json({ message: "شكرًا لك! تم نشر تقييمك", review });
    })
);

// صفحة تقييمات المهني نفسه: الملخص + القائمة
router.get("/api/reviews/mine", authmiddleware, requireRole("pro"), async (req, res) => {
  const id = String(req.currentUser._id);
  const [summary, list] = await Promise.all([ratingSummary(id), listReviews(id, req.query, id)]);
  res.json({ summary, ...list });
});

// رد المهني على التقييم (مرة واحدة، والتقييم يخصه)
router.post("/api/reviews/:id/reply", authmiddleware, requireRole("pro"), async (req, res) => {
  const review = await loadReview(req.params.id);
  if (review.providerId !== String(req.currentUser._id)) {
    throw httpError(403, "لا يمكنك الرد على تقييم لا يخصك");
  }
  if (review.reply?.text) throw httpError(409, "تم الرد على هذا التقييم من قبل");
  const text = typeof req.body.text === "string" ? req.body.text.trim() : "";
  if (text.length < 2) throw httpError(400, "اكتب نص الرد");
  review.reply = { text: text.slice(0, 600), at: new Date() };
  await review.save();
  res.json({ message: "تم نشر ردك", reply: review.reply });
});

// "مفيد" — تبديل (مرة لكل مستخدم، ولا يحسب لصاحب التقييم أو المهني نفسه)
router.post("/api/reviews/:id/helpful", authmiddleware, async (req, res) => {
  const review = await loadReview(req.params.id);
  const uid = String(req.user.id);
  if ([review.customerId, review.providerId].includes(uid)) {
    throw httpError(409, "لا يمكنك التصويت على هذا التقييم");
  }
  const already = review.helpfulBy.includes(uid);
  review.helpfulBy = already ? review.helpfulBy.filter((x) => x !== uid) : [...review.helpfulBy, uid];
  await review.save();
  res.json({ helpfulCount: review.helpfulBy.length, helpedByMe: !already });
});

// الإبلاغ عن محتوى غير لائق (مرة لكل مستخدم)
router.post("/api/reviews/:id/report", authmiddleware, async (req, res) => {
  const review = await loadReview(req.params.id);
  const uid = String(req.user.id);
  if (review.reports.some((r) => r.userId === uid)) {
    throw httpError(409, "تم استلام بلاغك عن هذا التقييم من قبل");
  }
  const reason = typeof req.body.reason === "string" ? req.body.reason.trim().slice(0, 300) : "";
  review.reports.push({ userId: uid, reason: reason || "محتوى غير لائق", at: new Date() });
  await review.save();
  res.json({ message: "شكرًا، سيتم مراجعة البلاغ من فريق مهارتي" });
});

module.exports = router;
