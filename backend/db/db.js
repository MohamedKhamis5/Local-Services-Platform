require("dotenv").config();
const mongoose = require("mongoose");
const { CATEGORY_KEYS, PAYMENT_METHODS } = require("../config/locale");

const conn = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in .env file");
  }
  await mongoose.connect(process.env.MONGO_URI);
};

// ================= 1. جدول المستخدمين =================
const Userschema = new mongoose.Schema(
  {
    fname: {
      required: true,
      type: String,
    },
    lname: {
      required: true,
      type: String,
    },
    phone: {
      type: String,
      required: true,
    },
    city: {
      required: true,
      type: String,
    },
    // العنوان الرئيسي (الشارع - رقم المبنى) من صفحة التسجيل
    address: {
      type: String,
      default: "",
    },
    email: {
      required: true,
      type: String,
      unique: true,
    },
    // تاريخ الميلاد اختياري طبقًا للتصميم
    bdate: {
      type: Date,
    },
    password: {
      required: true,
      type: String,
    },
    role: {
      type: String,
      required: true,
      default: "customer",
    },
    status: {
      type: String,
      enum: ["active", "pending", "suspended", "warning"],
      default: "active",
    },
    statusReason: {
      type: String,
      default: "",
    },
    specialty: {
      type: String,
      default: "فني صيانة معتمد",
    },
    rating: {
      type: Number,
      default: 5.0,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    // استقبال الطلبات الفورية (Toggle في صفحة تصفح الطلبات)
    acceptingInstant: {
      type: Boolean,
      default: true,
    },
    // ===== الملف العام للمهني (شاشة 3) — يُعبّأ من معالج الاعتماد لاحقًا =====
    district: { type: String, default: "" },
    avatar: { type: String, default: "" },
    headline: { type: String, default: "" },
    bio: { type: String, default: "", maxlength: 1500 },
    mainCategory: { type: String, enum: [...CATEGORY_KEYS, ""], default: "" },
    experienceYears: { type: Number, default: 0, min: 0, max: 60 },
    // رسوم الكشف والمعاينة (تُخصم عند التنفيذ)
    inspectionFee: { type: Number, default: 0, min: 0 },
    serviceAreas: { type: [String], default: [] },
    languages: { type: [String], default: [] },
    // [{ day: "السبت - الخميس", hours: "9:00 ص - 9:00 م" }]
    workingHours: {
      type: [{ day: String, hours: String, _id: false }],
      default: [],
    },
    avgResponseMinutes: { type: Number, default: 0 },
    // تفضيل التنبيهات (شاشات 7 و8)
    notifyEnabled: { type: Boolean, default: true },
    // ===== العناوين المحفوظة (شاشات 7 و8 و10) — عنوان افتراضي واحد فقط =====
    addresses: {
      type: [
        {
          label: { type: String, required: true, trim: true, maxlength: 40 },
          line1: { type: String, required: true, trim: true, maxlength: 160 },
          details: { type: String, default: "", trim: true, maxlength: 160 },
          city: { type: String, required: true },
          district: { type: String, default: "" },
          lat: { type: Number, min: -90, max: 90 },
          lng: { type: Number, min: -180, max: 180 },
          isDefault: { type: Boolean, default: false },
        },
      ],
      default: [],
    },
    // ===== معالج اعتماد المهني (شاشة 6) =====
    subSpecialties: { type: [String], default: [] },
    // قرار 15: صورة الهوية فقط (بدون رقم) — تُحفظ في مجلد خاص غير منشور
    documents: {
      idCard: { path: String, name: String, mime: String, uploadedAt: Date },
      license: { path: String, name: String, mime: String, uploadedAt: Date },
    },
    termsAcceptedAt: Date,
    onboardingStep: { type: Number, default: 1, min: 1, max: 4 },
    // "" = حساب قديم قبل المعالج
    onboardingStatus: {
      type: String,
      enum: ["", "draft", "submitted", "approved", "rejected"],
      default: "",
    },
    submittedAt: Date,
    goldBadge: { type: Boolean, default: false },
    // عداد مشاهدات الملف العام (قرار 14) — يتصفر أول كل شهر
    profileViews: {
      month: { type: String, default: "" },
      count: { type: Number, default: 0 },
    },
    // ⚠️ حقول قديمة: تُنقل تلقائيًا إلى fixedServiceModel و portfolioItemModel
    // عند أول طلب من المهني، ثم تُفرّغ
    fixedServices: {
      type: Array,
      default: [],
    },
    portfolioProjects: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true }
);

const userModel = mongoose.model("mahartyuser", Userschema);

// ================= 2. جدول طلبات الصيانة والخدمات =================
const servicesSchema = new mongoose.Schema(
  {
    requesterId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      required: true,
      type: String,
      enum: CATEGORY_KEYS,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    images: {
      type: [String],
      default: [],
    },
    // "0" لو الميزانية "معاينة أولاً"
    budget: {
      type: String,
      required: true,
    },
    // fixed: مبلغ محدد، range: نطاق (budgetMin–budgetMax)، inspection: معاينة أولًا
    budgetType: {
      type: String,
      enum: ["fixed", "range", "inspection"],
      default: "fixed",
    },
    budgetMin: { type: Number, default: 0 },
    budgetMax: { type: Number, default: 0 },
    negotiable: { type: Boolean, default: true },
    // morning | noon | evening | urgent
    timeSlot: { type: String, default: "" },
    video: { type: String, default: "" },
    // نسخة من العنوان المحفوظ وقت إنشاء الطلب (لا تتغير لو العميل عدّل عنوانه لاحقًا)
    addressSnapshot: {
      label: String,
      line1: String,
      details: String,
      city: String,
      district: String,
      lat: Number,
      lng: Number,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    time: {
      type: String,
      default: "فوري",
    },
    location: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
      default: "",
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    // open → scheduled (قبول عرض) → in_progress (بدء المهني) → completed (إنهاء المهني)
    status: {
      type: String,
      enum: ["open", "scheduled", "in_progress", "completed", "cancelled"],
      default: "open",
    },
    isUrgent: {
      type: Boolean,
      default: false,
    },
    acceptedOfferId: {
      type: String,
      default: null,
    },
    technicianId: {
      type: String,
      default: null,
    },
    technicianName: {
      type: String,
      default: "",
    },
    technicianSpecialty: {
      type: String,
      default: "",
    },
    technicianRating: {
      type: Number,
      default: 4.9,
    },
    technicianReviews: {
      type: Number,
      default: 24,
    },
    finalPrice: {
      type: Number,
      default: 0,
    },
    progress: {
      type: Number,
      default: 0,
    },
    stageText: {
      type: String,
      default: "",
    },
    startedAt: Date,
    completedAt: Date,
    // تأكيد العميل لإنهاء العمل (يحرر الضمان المحجوز)
    confirmedAt: Date,
    warrantyDays: {
      type: Number,
      default: 0,
    },
    visitReport: {
      type: String,
      default: "",
    },
    rating: {
      type: Number,
      default: null,
    },
    reviewComment: {
      type: String,
      default: "",
    },
    paymentMethod: {
      type: String,
      default: "",
    },
    paymentType: {
      type: String,
      enum: [...Object.keys(PAYMENT_METHODS), ""],
      default: "",
    },
    // قرار 5: محاكاة الضمان المحجوز (Escrow)
    // pending: لم يُدفع بعد (الدفع عند إتمام العمل)
    // held: مدفوع ومحجوز لدى المنصة
    // released: حُوِّل للمهني بعد تأكيد العميل
    // refunded: أُعيد للعميل (إلغاء أو حكم نزاع)
    paymentStatus: {
      type: String,
      enum: ["none", "pending", "held", "released", "refunded"],
      default: "none",
    },
    // نسبة ما يستحقه المهني من المبلغ (1 كامل، 0.5 عند حكم التقسيم في نزاع، 0 عند الاسترداد)
    payoutRatio: {
      type: Number,
      default: 1,
      min: 0,
      max: 1,
    },
  },
  { timestamps: true }
);

const serviceModel = mongoose.model("Mahartyservices", servicesSchema);

// ================= 3. جدول عروض أسعار الحرفيين =================
const offerSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
    },
    serviceTitle: {
      type: String,
      default: "",
    },
    craftsmanId: {
      type: String,
      required: true,
    },
    craftsmanName: {
      type: String,
      required: true,
    },
    craftsmanSpecialty: {
      type: String,
      default: "فني صيانة معتمد",
    },
    craftsmanAvatar: {
      type: String,
      default: "",
    },
    craftsmanRating: {
      type: Number,
      default: 4.9,
    },
    reviewsCount: {
      type: Number,
      default: 12,
    },
    distance: {
      type: String,
      default: "",
    },
    availability: {
      type: String,
      default: "متاح اليوم",
    },
    price: {
      type: Number,
      required: true,
    },
    labor: {
      type: Number,
      default: 0,
    },
    parts: {
      type: Number,
      default: 0,
    },
    warranty: {
      type: Number,
      default: 30,
    },
    // موعد الحضور المقترح (HH:MM) + التاريخ المحسوب من موعد الطلب
    visitTime: {
      type: String,
      default: "",
    },
    arrivalAt: Date,
    // المدة التقديرية بالدقائق
    duration: {
      type: Number,
      default: 0,
    },
    commitInvoice: {
      type: Boolean,
      default: false,
    },
    images: {
      type: [String],
      default: [],
    },
    message: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const offerModel = mongoose.model("Mahartyoffers", offerSchema);

// ================= 4. الخدمات الثابتة (باقات المهني) =================
const fixedServiceSchema = new mongoose.Schema(
  {
    providerId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: CATEGORY_KEYS, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 1 },
    duration: { type: Number, default: 30, min: 0 },
    warranty: { type: Number, default: 30, min: 0 },
    includes: { type: [String], default: [] },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);
const fixedServiceModel = mongoose.model("Mahartyfixedservices", fixedServiceSchema);

// ================= 5. معرض الأعمال =================
const portfolioItemSchema = new mongoose.Schema(
  {
    providerId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: CATEGORY_KEYS, required: true },
    description: { type: String, default: "" },
    location: { type: String, default: "" },
    duration: { type: String, default: "" },
    completedAt: { type: Date, default: Date.now },
    beforeAfter: { type: Boolean, default: false },
    // [{ url: "uploads/xxx.jpg", label: "قبل" }]
    images: {
      type: [{ url: String, label: { type: String, default: "" }, _id: false }],
      default: [],
    },
    badge: {
      text: String,
      color: String,
    },
  },
  { timestamps: true }
);
const portfolioItemModel = mongoose.model("Mahartyportfolio", portfolioItemSchema);

// ================= 6. النزاعات =================
const disputeSchema = new mongoose.Schema(
  {
    number: { type: String, unique: true },
    orderId: { type: String, required: true, index: true },
    customerId: { type: String, required: true },
    providerId: { type: String, required: true },
    category: {
      type: String,
      enum: ["quality", "no_show", "parts_cost", "deposit_refund", "other"],
      default: "other",
    },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    evidence: { type: [String], default: [] },
    response: {
      text: { type: String, default: "" },
      evidence: { type: [String], default: [] },
      at: Date,
    },
    status: {
      type: String,
      enum: ["open", "investigating", "awaiting_parties", "resolved"],
      default: "open",
    },
    severity: { type: String, enum: ["urgent", "normal"], default: "normal" },
    escrowAmount: { type: Number, default: 0 },
    decision: {
      type: String,
      enum: ["", "refund_customer", "release_to_pro", "split"],
      default: "",
    },
    adminNotes: { type: String, default: "" },
    resolvedBy: String,
    resolvedAt: Date,
  },
  { timestamps: true }
);
const disputeModel = mongoose.model("Mahartydisputes", disputeSchema);

// ================= 7. التقييمات والمراجعات (شاشة 4) =================
// تقييم واحد لكل طلب مكتمل، من صاحب الطلب فقط
const reviewSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    providerId: { type: String, required: true, index: true },
    customerId: { type: String, required: true, index: true },
    category: { type: String, default: "" },
    serviceTitle: { type: String, default: "" },
    rating: { type: Number, required: true, min: 1, max: 5 },
    // التقييمات الفرعية (اختيارية — 0 = لم تُقيّم)
    punctuality: { type: Number, default: 0, min: 0, max: 5 },
    quality: { type: Number, default: 0, min: 0, max: 5 },
    value: { type: Number, default: 0, min: 0, max: 5 },
    comment: { type: String, default: "", trim: true, maxlength: 1000 },
    images: { type: [String], default: [] },
    reply: {
      text: { type: String, default: "" },
      at: Date,
    },
    helpfulBy: { type: [String], default: [] },
    reports: {
      type: [{ userId: String, reason: String, at: Date, _id: false }],
      default: [],
    },
  },
  { timestamps: true }
);
const reviewModel = mongoose.model("Mahartyreviews", reviewSchema);

module.exports = {
  conn,
  userModel,
  serviceModel,
  offerModel,
  fixedServiceModel,
  portfolioItemModel,
  disputeModel,
  reviewModel,
};
