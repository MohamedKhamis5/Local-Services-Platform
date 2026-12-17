// بيانات تجريبية مصرية تغطي دورة الطلب كاملة
// الاستخدام: ضع DEMO_PASSWORD في backend/.env ثم شغّل: node seed.js
// لإعادة إنشاء البيانات التجريبية فقط (حسابات @maharty.test وما يخصها): node seed.js --reset
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const {
  conn,
  userModel,
  serviceModel,
  offerModel,
  disputeModel,
  fixedServiceModel,
  portfolioItemModel,
  reviewModel,
} = require("./db/db");
const { refreshProviderRating } = require("./lib/reviews");
const { PAYMENT_METHODS } = require("./config/locale");

const DAY = 86400000;
const HOUR = 3600000;
const daysFromNow = (d) => new Date(Date.now() + d * DAY);
const DOMAIN = "@maharty.test";

const accounts = [
  { key: "admin", role: "admin", fname: "مدير", lname: "المنصة", city: "القاهرة", address: "التجمع الخامس - شارع التسعين", phone: "01000000001" },
  { key: "provider1", role: "worker", fname: "محمود", lname: "عبد الرحمن", city: "القاهرة", address: "مدينة نصر - شارع عباس العقاد", phone: "01012345678", specialty: "فني تكييف وتبريد", district: "مدينة نصر", mainCategory: "cooling", headline: "فني تكييف وتبريد معتمد • تمديدات وأنظمة كهرباء منزلية", bio: "أعمل في صيانة وتركيب التكييفات بكل أنواعها من 9 سنين، ومعايا فريق صغير مدرب. بلتزم بالمواعيد وبستخدم قطع غيار أصلية بفاتورة، وبقدم ضمان مكتوب على كل شغل.", experienceYears: 9, inspectionFee: 150, serviceAreas: ["مدينة نصر", "مصر الجديدة", "التجمع الخامس", "المعادي"], languages: ["العربية", "الإنجليزية"], subSpecialties: ["تركيب سبليت", "شحن فريون", "صيانة كمبروسر", "غسيل وحدات"], onboardingStatus: "approved", onboardingStep: 4, workingHours: [{ day: "السبت - الخميس", hours: "9:00 ص - 9:00 م" }, { day: "الجمعة", hours: "بعد الصلاة - 6:00 م" }], avgResponseMinutes: 15 },
  { key: "provider2", role: "worker", fname: "إبراهيم", lname: "السيد", city: "الجيزة", address: "الدقي - شارع التحرير", phone: "01112345678", specialty: "سباكة وتمديدات صحية", district: "الدقي", mainCategory: "plumbing", subSpecialties: ["كشف تسريبات", "تأسيس شبكات", "تركيب سخانات"], onboardingStatus: "approved", onboardingStep: 4, headline: "سباك معتمد • كشف تسريبات وتأسيس شبكات", bio: "متخصص في كشف التسريبات بدون تكسير وتأسيس شبكات المياه للشقق الجديدة.", experienceYears: 6, inspectionFee: 100, serviceAreas: ["الدقي", "المهندسين", "الهرم", "فيصل"], workingHours: [{ day: "يوميًا", hours: "8:00 ص - 8:00 م" }], avgResponseMinutes: 25 },
  { key: "provider3", role: "worker", fname: "منى", lname: "حسن", city: "الإسكندرية", address: "سموحة - شارع فوزي معاذ", phone: "01212345678", specialty: "نقاشة ودهانات", status: "pending", mainCategory: "paint", onboardingStatus: "draft", onboardingStep: 2 },
  { key: "customer1", role: "customer", fname: "أحمد", lname: "مصطفى", city: "دمياط", address: "دمياط الجديدة - الحي الثالث", phone: "01512345678", district: "دمياط الجديدة", addresses: [
    { label: "المنزل", line1: "الحي الثالث - المجاورة الأولى - عمارة 12", details: "الدور الرابع - شقة 8", city: "دمياط", district: "دمياط الجديدة", lat: 31.4337, lng: 31.6764, isDefault: true },
    { label: "المصيف", line1: "رأس البر - شارع 77", details: "شاليه 3", city: "دمياط", district: "رأس البر", lat: 31.5137, lng: 31.8192 },
  ] },
  { key: "customer2", role: "customer", fname: "سلمى", lname: "فاروق", city: "الإسكندرية", address: "سيدي جابر - شارع أبو قير", phone: "01098765432", district: "سيدي جابر", addresses: [
    { label: "المنزل", line1: "شارع أبو قير - عمارة 40", details: "الدور السادس", city: "الإسكندرية", district: "سيدي جابر", lat: 31.2186, lng: 29.9425, isDefault: true },
  ] },
  { key: "customer3", role: "customer", fname: "يوسف", lname: "كمال", city: "الجيزة", address: "الشيخ زايد - الحي العاشر", phone: "01187654321" },
];
const emails = accounts.map((a) => a.key + DOMAIN);

async function reset() {
  const users = await userModel.find({ email: { $in: emails } }).select("_id").lean();
  const ids = users.map((u) => String(u._id));
  const services = await serviceModel.find({ requesterId: { $in: ids } }).select("_id").lean();
  const serviceIds = services.map((s) => String(s._id));
  await Promise.all([
    offerModel.deleteMany({ $or: [{ serviceId: { $in: serviceIds } }, { craftsmanId: { $in: ids } }] }),
    disputeModel.deleteMany({ $or: [{ customerId: { $in: ids } }, { providerId: { $in: ids } }] }),
    fixedServiceModel.deleteMany({ providerId: { $in: ids } }),
    portfolioItemModel.deleteMany({ providerId: { $in: ids } }),
    reviewModel.deleteMany({ $or: [{ customerId: { $in: ids } }, { providerId: { $in: ids } }] }),
    serviceModel.deleteMany({ requesterId: { $in: ids } }),
  ]);
  await userModel.deleteMany({ _id: { $in: ids } });
  console.log(`Removed ${ids.length} demo accounts and their data.`);
}

async function seed() {
  if (!process.env.DEMO_PASSWORD) {
    throw Error("Set DEMO_PASSWORD in backend/.env before seeding");
  }
  await conn();
  if (process.argv.includes("--reset")) await reset();

  if (await userModel.exists({ email: { $in: emails } })) {
    console.log("Demo accounts already exist. Data left unchanged (use --reset to recreate).");
    return;
  }

  const password = await bcrypt.hash(process.env.DEMO_PASSWORD, 10);
  const users = await userModel.insertMany(
    accounts.map(({ key, ...a }, i) => ({ status: "active", ...a, email: emails[i], password }))
  );
  const by = Object.fromEntries(accounts.map((a, i) => [a.key, users[i]]));
  const { provider1: pro1, provider2: pro2, customer1: c1, customer2: c2, customer3: c3 } = by;
  const id = (doc) => String(doc._id);
  const name = (u) => `${u.fname} ${u.lname}`;

  // طلب جديد بالحالة المطلوبة
  const order = (customer, data) => ({
    requesterId: id(customer),
    location: `${customer.city} - ${customer.address}`,
    budgetType: "fixed",
    ...data,
  });
  const offer = (job, pro, price, extra = {}) => ({
    serviceId: id(job),
    serviceTitle: job.title,
    craftsmanId: id(pro),
    craftsmanName: name(pro),
    craftsmanSpecialty: pro.specialty,
    craftsmanRating: pro.rating,
    reviewsCount: pro.reviewsCount,
    price,
    labor: Math.round(price * 0.8),
    parts: price - Math.round(price * 0.8),
    warranty: 30,
    visitTime: "16:30",
    duration: 60,
    message: "أهلًا بحضرتك، أقدر أوصل في الموعد المطلوب ومعايا كل العدة وقطع الغيار الأصلية.",
    ...extra,
  });
  // يربط العرض المقبول بالطلب كما يفعل مسار قبول العرض
  const accept = async (job, acceptedOffer, paymentType, extra = {}) => {
    Object.assign(job, {
      status: "scheduled",
      acceptedOfferId: id(acceptedOffer),
      technicianId: acceptedOffer.craftsmanId,
      technicianName: acceptedOffer.craftsmanName,
      technicianSpecialty: acceptedOffer.craftsmanSpecialty,
      technicianRating: acceptedOffer.craftsmanRating,
      technicianReviews: acceptedOffer.reviewsCount,
      finalPrice: acceptedOffer.price,
      warrantyDays: acceptedOffer.warranty,
      stageText: "تم تأكيد الحجز وبانتظار زيارة الفني",
      paymentType,
      paymentMethod: PAYMENT_METHODS[paymentType],
      paymentStatus: paymentType === "cash" ? "pending" : "held",
      ...extra,
    });
    return job.save();
  };

  // ---------- طلبات مفتوحة ----------
  const [acJob, paintJob, lightJob] = await serviceModel.insertMany([
    order(c1, { title: "صيانة تكييف لا يبرد", category: "cooling", description: "التكييف الشباك بيشتغل لكن مش بيبرد خالص، محتاج فحص وشحن فريون لو لزم.", budget: "600", date: daysFromNow(1), time: "14:00", isUrgent: true }),
    order(c2, { title: "دهان غرفة نوم", category: "paint", description: "غرفة 4×4 محتاجة معجون ودهان بلاستيك لونين.", budget: "0", budgetType: "inspection", date: daysFromNow(3), time: "10:00" }),
    order(c3, { title: "تركيب نجفة وسبوتات", category: "electricity", description: "تركيب نجفة في الصالة و6 سبوتات ليد في الطرقة.", budget: "450", date: daysFromNow(2), time: "18:00" }),
  ]);
  await offerModel.insertMany([
    offer(acJob, pro1, 550, { warranty: 90, commitInvoice: true }),
    offer(acJob, pro2, 600, { visitTime: "17:00", duration: 90 }),
    offer(lightJob, pro1, 400, { visitTime: "18:30", duration: 120 }),
  ]);

  // ---------- مجدول (مدفوع بميزة ومحجوز) ----------
  const leakJob = await serviceModel.create(
    order(c1, { title: "إصلاح تسريب مياه في الحمام", category: "plumbing", description: "تسريب تحت الحوض وصوت مياه في الحيطة.", budget: "350", date: daysFromNow(1), time: "12:00" })
  );
  await accept(leakJob, await offerModel.create(offer(leakJob, pro2, 320, { status: "accepted" })), "meeza");

  // ---------- قيد التنفيذ ----------
  const washerJob = await serviceModel.create(
    order(c2, { title: "صيانة غسالة أوتوماتيك", category: "devices", description: "الغسالة بتقف في نص البرنامج وبتطلع كود خطأ E21.", budget: "500", date: new Date(), time: "11:00" })
  );
  await accept(washerJob, await offerModel.create(offer(washerJob, pro1, 450, { status: "accepted", warranty: 60 })), "wallet", {
    status: "in_progress",
    startedAt: new Date(Date.now() - 2 * HOUR),
    progress: 60,
    stageText: "تم فك المضخة وجاري تغيير الفلتر",
  });

  // ---------- مكتمل ومؤكد ومقيّم ----------
  const panelJob = await serviceModel.create(
    order(c1, { title: "صيانة لوحة الكهرباء", category: "electricity", description: "القاطع الرئيسي بيفصل كل شوية.", budget: "450", date: daysFromNow(-6), time: "11:00" })
  );
  await accept(panelJob, await offerModel.create(offer(panelJob, pro1, 400, { status: "accepted" })), "cash", {
    status: "completed",
    startedAt: daysFromNow(-6),
    completedAt: daysFromNow(-6),
    confirmedAt: daysFromNow(-5),
    progress: 100,
    paymentStatus: "released",
    stageText: "تم إنهاء العمل وتأكيده من العميل",
    visitReport: "تم تغيير القاطع الرئيسي وربط الأرضي.",
    rating: 5,
    reviewComment: "شغل نظيف والتزام بالمواعيد، أنصح بيه جدًا.",
  });

  // ---------- مكتمل وعليه نزاع تم الفصل فيه (صرف للفني) ----------
  const doorJob = await serviceModel.create(
    order(c2, { title: "تركيب باب خشب للمطبخ", category: "carpentry", description: "تركيب باب جديد مع الكالون والمفصلات.", budget: "900", date: daysFromNow(-12), time: "10:00" })
  );
  await accept(doorJob, await offerModel.create(offer(doorJob, pro1, 850, { status: "accepted" })), "card", {
    status: "completed",
    startedAt: daysFromNow(-12),
    completedAt: daysFromNow(-12),
    confirmedAt: daysFromNow(-10),
    progress: 100,
    paymentStatus: "released",
    stageText: "تم الفصل في البلاغ: صرف المبلغ للفني",
    rating: 4,
    reviewComment: "الباب ممتاز بس اتأخر شوية.",
  });

  // ---------- مكتمل وبانتظار تأكيد العميل + نزاع مفتوح ----------
  const cleanJob = await serviceModel.create(
    order(c3, { title: "تنظيف شقة بعد التشطيب", category: "cleaning", description: "شقة 150 متر محتاجة تنظيف كامل بعد التشطيب.", budget: "1200", date: daysFromNow(-2), time: "09:00" })
  );
  await accept(cleanJob, await offerModel.create(offer(cleanJob, pro2, 1100, { status: "accepted", warranty: 7 })), "card", {
    status: "completed",
    startedAt: daysFromNow(-2),
    completedAt: daysFromNow(-2),
    progress: 100,
    stageText: "تم إنهاء العمل وبانتظار تأكيد العميل",
  });

  await disputeModel.insertMany([
    {
      number: "DSP-101",
      orderId: id(doorJob),
      customerId: id(c2),
      providerId: id(pro1),
      category: "no_show",
      description: "الفني وصل بعد الموعد المتفق عليه بساعة ونص من غير ما يبلغني.",
      response: { text: "كان فيه حادثة على الطريق وبلغت العميلة تليفونيًا قبل الموعد.", at: new Date(daysFromNow(-11).getTime() + HOUR) },
      status: "resolved",
      severity: "normal",
      escrowAmount: 850,
      decision: "release_to_pro",
      adminNotes: "تم التأكد من سجل المكالمات، والعمل نفسه منفذ بجودة.",
      resolvedBy: id(by.admin),
      resolvedAt: new Date(daysFromNow(-11).getTime() + 3 * HOUR),
      createdAt: daysFromNow(-11),
    },
    {
      number: "DSP-102",
      orderId: id(cleanJob),
      customerId: id(c3),
      providerId: id(pro2),
      category: "quality",
      description: "الشبابيك والأرضيات في أوضة النوم لسه عليها بقع دهان وأسمنت.",
      status: "open",
      severity: "normal",
      escrowAmount: 1100,
    },
  ]);

  // ---------- الخدمات الثابتة ----------
  await fixedServiceModel.insertMany([
    { providerId: id(pro1), title: "تنظيف وصيانة تكييف سبليت", category: "cooling", description: "غسيل الوحدة الداخلية والخارجية وفحص الضغط.", price: 350, duration: 60, warranty: 30, includes: ["غسيل بالمضخة", "فحص الفريون", "تنظيف الفلاتر"] },
    { providerId: id(pro1), title: "شحن فريون تكييف", category: "cooling", description: "شحن فريون أصلي مع كشف التسريب.", price: 600, duration: 45, warranty: 90, includes: ["كشف تسريب", "فريون R410"] },
    { providerId: id(pro1), title: "تركيب تكييف جديد", category: "cooling", description: "تركيب كامل حتى 3 متر مواسير.", price: 900, duration: 180, warranty: 14, includes: ["حامل", "مواسير 3 متر"], active: false },
    { providerId: id(pro2), title: "تسليك بالوعة أو حوض", category: "plumbing", description: "تسليك بالسوستة الكهربائية.", price: 200, duration: 30, warranty: 7, includes: ["سوستة كهربائية"] },
    { providerId: id(pro2), title: "تركيب خلاط أو سخان", category: "plumbing", description: "تركيب مع اختبار التسريب.", price: 250, duration: 45, warranty: 30, includes: ["شريط تفلون", "اختبار ضغط"] },
  ]);

  // ---------- التقييمات (جدول المراجعات) ----------
  await reviewModel.insertMany([
    { orderId: id(panelJob), providerId: id(pro1), customerId: id(c1), category: "electricity", serviceTitle: panelJob.title, rating: 5, punctuality: 5, quality: 5, value: 4, comment: "شغل نظيف والتزام بالمواعيد، أنصح بيه جدًا.", reply: { text: "شكرًا لحضرتك يا أستاذ أحمد، في الخدمة دايمًا.", at: daysFromNow(-4) }, createdAt: daysFromNow(-5) },
    { orderId: id(doorJob), providerId: id(pro1), customerId: id(c2), category: "carpentry", serviceTitle: doorJob.title, rating: 4, punctuality: 3, quality: 5, value: 4, comment: "الباب ممتاز بس اتأخر شوية.", createdAt: daysFromNow(-10) },
  ]);
  await Promise.all([refreshProviderRating(id(pro1)), refreshProviderRating(id(pro2))]);

  // ---------- معرض الأعمال ----------
  await portfolioItemModel.insertMany([
    { providerId: id(pro1), title: "تركيب 3 وحدات سبليت لشقة في مدينة نصر", category: "cooling", description: "تركيب كامل مع تمديد المواسير النحاس وعزلها.", location: "مدينة نصر", duration: "يومين", completedAt: daysFromNow(-20) },
  ]);

  console.log("Created demo accounts:", emails.join(", "));
}

seed()
  .catch((e) => {
    console.error(e.message.startsWith("Set DEMO") ? e.message : "Seed failed: " + e.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
