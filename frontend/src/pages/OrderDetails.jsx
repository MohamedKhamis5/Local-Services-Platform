import { useMemo, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import {
  IoBuildOutline,
  IoCalendarOutline,
  IoCallOutline,
  IoCashOutline,
  IoChatbubbleEllipsesOutline,
  IoCheckmarkCircle,
  IoChevronBack,
  IoClose,
  IoCloseCircleOutline,
  IoExpandOutline,
  IoGridOutline,
  IoHeadsetOutline,
  IoHomeOutline,
  IoLocationOutline,
  IoLockClosedOutline,
  IoLogoWhatsapp,
  IoRefreshOutline,
  IoShareSocialOutline,
  IoShieldCheckmarkOutline,
  IoStar,
  IoTimeOutline,
} from "react-icons/io5";

const DEFAULT_ORDER = {
  id: "MR-84920",
  status: "open",
  title: "إصلاح تسريب مفرط في صنبور المغسلة وتغيير ليات التغذية",
  category: "سباكة وتمديدات",
  categoryLabel: "فئة السباكة والصيانة",
  priority: "أولوية متوسطة",
  publishedAgo: "نُشر منذ ساعتين",
  publishedAt: "اليوم 02:15 م",
  location: "الرياض - حي النرجس",
  addressTitle: "حي النرجس، شارع أنس بن مالك",
  addressDetails: "فيلا رقم 42، الدور الأرضي",
  description:
    "يوجد تسريب مياه قوي ومستمر أسفل حوض المغسلة بالدور الأول (دورة المياه الرئيسية). التسريب يبدأ فور فتح محبس الماء البارد ويتجمع أسفل الخزانة مما أدى لتلف حواف الخشب السفلية. المشكلة تبدو من ليات التغذية المرنة أو الصمام الزاوي النحاسي. يحتاج كشف شامل واستبدال الليات مع تركيب عازل وتفقد خلاط المياه للتأكد من عدم وجود تشققات داخلية.",
  budget: "100 - 150 ر.س",
  budgetNote: "شامل الكشف",
  visitSchedule: "غداً: 4:00 م - 8:00 م",
  visitPeriod: "فترة مسائية",
  images: [
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=400&fit=crop",
  ],
};

const INITIAL_OFFERS = [
  {
    id: "offer-1",
    recommended: true,
    name: "أحمد منصور",
    role: "مهندس معتمد ومفحوص",
    rating: 4.9,
    reviews: 124,
    completedJobs: "+150 مهمة ناجحة",
    price: 120,
    priceLabel: "إجمالي العرض المقترح",
    priceNote: "يشمل أجور اليد والكشف والضمان",
    priceNoteGreen: true,
    message:
      '"جاهز للحضور غداً الساعة 4:30 عصراً مع كافة قطع الغيار الإيطالية الأصلية وليات الفولاذ المقاومة للضغط العالي. العرض يشمل فحص الضغط، تبديل الليات، وضمان كتابي لمدة 30 يوماً على سلامة التركيب من أي تسريب."',
    proposedTime: "غداً 4:30 م",
    warranty: "30 يوماً",
    distanceKm: 2.8,
    distanceText: "يبعد عنك 2.8 كم",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "offer-2",
    recommended: false,
    name: "سالم باوزير",
    roleBadge: "سباك محترف",
    rating: 4.7,
    reviews: 85,
    completedJobs: "540 مهمة منجزة",
    price: 110,
    priceLabel: "السعر الإجمالي",
    priceNote: "شامل الزيارة والفحص",
    priceNoteGreen: false,
    message:
      '"متاح للزيارة غداً صباحاً أو مساءً حسب وقتكم الملائم. سأقوم باختبار المحابس واستبدال الليات مع مانع تسريب تفلون ومطاط جديد مع ضمان شهر كامل."',
    proposedTime: "غداً 5:30 م",
    warranty: "30 يوماً",
    distanceKm: 7,
    distanceText: "يبعد 7 كم",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "offer-3",
    recommended: false,
    name: "إبراهيم الشريف",
    roleBadge: "فني صيانة عامة",
    rating: 4.6,
    reviews: 41,
    completedJobs: "210 مهمة",
    price: 135,
    priceLabel: "السعر الإجمالي",
    priceNote: "شامل قطع التثبيت الألمانية",
    priceNoteGreen: false,
    message:
      '"العرض شامل استبدال الليات مع مانع تسريب ألماني مقاوم للحرارة العالية وفحص سيفون المغسلة للتأكد من عدم وجود تصريف بطيء أو ضغط راجع."',
    proposedTime: "غداً 7:00 م",
    warranty: "45 يوماً",
    distanceKm: 9,
    distanceText: "يبعد 9 كم",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",
  },
];

export default function OrderDetails({ user, orders = [], onCancelOrder }) {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [sortBy, setSortBy] = useState("rating");
  const [selectedImage, setSelectedImage] = useState(null);
  const [toast, setToast] = useState("");
  const [localCancelled, setLocalCancelled] = useState(false);

  const fullname =
    [user?.fname, user?.lname].filter(Boolean).join(" ") || "أحمد المهندس";

  // جلب بيانات الطلب من App أو من حالة التنقل أو البيانات الافتراضية
  const order = useMemo(() => {
    const found =
      orders.find((o) => o.id === orderId) || location.state?.order || null;

    if (!found) return DEFAULT_ORDER;

    return {
      ...DEFAULT_ORDER,
      id: found.id || DEFAULT_ORDER.id,
      status: found.status || "open",
      title: found.title || DEFAULT_ORDER.title,
      category: found.category || DEFAULT_ORDER.category,
      categoryLabel: found.category
        ? `فئة ${found.category}`
        : DEFAULT_ORDER.categoryLabel,
      priority: found.urgent ? "أولوية عاجلة" : "أولوية متوسطة",
      publishedAgo: found.createdAt ? "نُشر الآن" : DEFAULT_ORDER.publishedAgo,
      publishedAt: found.metaTime || "اليوم",
      location: found.location || DEFAULT_ORDER.location,
      addressTitle: found.location || DEFAULT_ORDER.addressTitle,
      addressDetails: found.addressDetails || DEFAULT_ORDER.addressDetails,
      description: found.description || DEFAULT_ORDER.description,
      budget: found.budget || found.averagePrice || DEFAULT_ORDER.budget,
      budgetNote: "شامل الكشف",
      visitSchedule: found.metaTime || DEFAULT_ORDER.visitSchedule,
      visitPeriod: found.timeSlot ? `فترة ${found.timeSlot}` : "فترة مسائية",
      images:
        found.images && found.images.length > 0
          ? found.images
          : DEFAULT_ORDER.images,
      acceptedOfferId: found.acceptedOfferId || null,
    };
  }, [orders, orderId, location.state]);

  const acceptedOfferId = order.acceptedOfferId;
  const isCancelled = order.status === "cancelled" || localCancelled;

  const sortedOffers = useMemo(() => {
    const list = [...INITIAL_OFFERS];
    if (sortBy === "price") {
      return list.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "distance") {
      return list.sort((a, b) => a.distanceKm - b.distanceKm);
    }
    return list.sort((a, b) => b.rating - a.rating);
  }, [sortBy]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("تم نسخ رابط الطلب بنجاح.");
    } catch {
      showToast("رابط الطلب جاهز للمشاركة.");
    }
  };

  const handleAccept = (offer) => {
    if (isCancelled || acceptedOfferId) return;
    navigate(`/orders/${order.id}/checkout`, {
      state: { order, offer },
    });
  };

  const handleCancel = () => {
    if (isCancelled) return;
    setLocalCancelled(true);
    if (onCancelOrder) {
      onCancelOrder(order.id);
    }
    showToast("تم إلغاء الطلب.");
  };

  const steps = [
    {
      num: 1,
      title: "1. تم نشر الطلب بنجاح",
      subtitle: `${order.publishedAt} بواسطة ${fullname}`,
      state: "done",
    },
    {
      num: 2,
      title: "2. استقبال العروض",
      subtitle: `تم استلام ${INITIAL_OFFERS.length} عروض منافسة حتى الآن`,
      state: acceptedOfferId ? "done" : isCancelled ? "pending" : "active",
      badge: !acceptedOfferId && !isCancelled ? "نشط حالياً" : "",
    },
    {
      num: 3,
      title: "3. اختيار الفني والدفع الآمن",
      subtitle: acceptedOfferId
        ? "تم اختيار الفني وتأكيد الموعد"
        : "قبول العرض وحجز الموعد وتأكيد العربون",
      state: acceptedOfferId ? "active" : "pending",
      badge: acceptedOfferId && !isCancelled ? "الخطوة الحالية" : "",
    },
    {
      num: 4,
      title: "4. تنفيذ الخدمة وتقييم العمل",
      subtitle: "اكتمال الصيانة واعتماد تحويل الرصيد",
      state: "pending",
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F7FA] py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="مسار التنقل"
            className="flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-[#006B96] transition-colors"
            >
              <IoHomeOutline size={14} />
              <span>الرئيسية</span>
            </Link>
            <IoChevronBack size={12} className="text-slate-400" />
            <Link
              to="/orders"
              className="hover:text-[#006B96] transition-colors"
            >
              طلباتي
            </Link>
            <IoChevronBack size={12} className="text-slate-400" />
            <span className="font-bold text-[#006B96]" dir="ltr">
              #{order.id}
            </span>
          </nav>

          <span className="inline-flex items-center gap-2 bg-white border border-slate-200/80 text-xs font-bold text-[#006B96] px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>تحديث فوري للعروض (مباشر)</span>
          </span>
        </div>

        {toast && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex items-center gap-2">
            <IoCheckmarkCircle
              size={18}
              className="text-emerald-600 shrink-0"
            />
            <span>{toast}</span>
          </div>
        )}
        <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {isCancelled ? (
                <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 text-xs font-bold px-3 py-1 rounded-full">
                  <IoCloseCircleOutline size={15} />
                  تم إلغاء الطلب
                </span>
              ) : acceptedOfferId ? (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full">
                  <IoCheckmarkCircle size={15} />
                  تم اختيار الفني وبانتظار تنفيذ الزيارة
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 bg-[#E6F4FB] text-[#006B96] text-xs font-bold px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#0095CE]" />
                  مفتوح - يستقبل عروض الحرفيين ({INITIAL_OFFERS.length} عروض
                  متوفرة)
                </span>
              )}

              <span
                className="bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-lg"
                dir="ltr"
              >
                #{order.id}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-slate-900 leading-snug">
              {order.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <IoTimeOutline size={14} className="text-slate-400" />
                {order.publishedAgo}
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <IoLocationOutline size={14} className="text-slate-400" />
                {order.location}
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <IoBuildOutline size={14} className="text-slate-400" />
                {order.categoryLabel}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 bg-[#F1F5F9] hover:bg-slate-200/80 text-slate-700 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <IoShareSocialOutline size={16} />
              <span>مشاركة الرابط</span>
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={isCancelled}
              className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <IoCloseCircleOutline size={17} />
              <span>{isCancelled ? "ملغي" : "إلغاء الطلب"}</span>
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#E9F5FC] text-[#006B96] flex items-center justify-center shrink-0">
                    <IoBuildOutline size={20} />
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      تفاصيل العطل والمشكلة
                    </h2>
                    <p className="text-xs text-slate-500">
                      المعلومات المرفوعة من العميل للحرفيين المتخصصين
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-[#E9F5FC] text-[#006B96] text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {order.category}
                  </span>
                  <span className="bg-orange-50 text-orange-600 text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {order.priority}
                  </span>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-100 rounded-xl p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {order.description}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-[#F8FAFC] border border-slate-100 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#E9F5FC] text-[#006B96] flex items-center justify-center shrink-0">
                      <IoCashOutline size={19} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500">
                        الميزانية المتوقعة
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                        {order.budget}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold bg-white border border-slate-200/80 text-slate-600 px-2.5 py-1 rounded-lg shrink-0">
                    {order.budgetNote}
                  </span>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-100 rounded-xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
                      <IoCalendarOutline size={19} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500">
                        الموعد المفضل للزيارة
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5 truncate">
                        {order.visitSchedule}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold bg-orange-50 text-orange-600 px-2.5 py-1 rounded-lg shrink-0">
                    {order.visitPeriod}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-800">
                    معاينة الصور المرفقة من الموقع ({order.images.length} صور)
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    انقر لتكبير الصورة
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {order.images.map((imgSrc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(imgSrc)}
                      className="group relative h-36 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 cursor-pointer"
                    >
                      <img
                        src={imgSrc}
                        alt={`صورة العطل ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/25 transition-colors flex items-center justify-center">
                        <IoExpandOutline
                          size={22}
                          className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-extrabold text-slate-900">
                      عروض الأسعار الواردة من المهنيين
                    </h2>
                    <span className="bg-[#F97316] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      {INITIAL_OFFERS.length} عروض متنافسة
                    </span>
                    <Link
                      to={`/orders/${order.id}/compare`}
                      state={{ order }}
                      className="inline-flex items-center gap-1 bg-[#E6F4FB] hover:bg-[#D5ECF8] text-[#006B96] text-[11px] font-extrabold px-3 py-1 rounded-full transition-colors"
                    >
                      <IoGridOutline size={13} />
                      <span>مقارنة العروض جنباً إلى جنب</span>
                    </Link>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    قارن بين تقييمات الفنيين، أوقات الوصول المقترحة والأسعار
                    الشاملة
                  </p>
                </div>

                <div className="inline-flex items-center bg-[#EBF1F6] rounded-xl p-1 self-start sm:self-center">
                  {[
                    { id: "rating", label: "الأعلى تقييماً" },
                    { id: "price", label: "الأقل سعراً" },
                    { id: "distance", label: "الأقرب وصولاً" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSortBy(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        sortBy === tab.id
                          ? "bg-white text-[#006B96] shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {sortedOffers.map((offer) => {
                  const isAccepted = acceptedOfferId === offer.id;
                  return (
                    <article
                      key={offer.id}
                      className={`bg-white rounded-2xl p-5 shadow-xs space-y-4 transition-all ${
                        offer.recommended
                          ? "border-2 border-[#0095CE]/35 shadow-sm"
                          : "border border-slate-200/75"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className="relative shrink-0">
                            <img
                              src={offer.avatar}
                              alt={offer.name}
                              className="w-13 h-13 rounded-2xl object-cover border border-slate-200"
                            />
                            <IoCheckmarkCircle
                              size={18}
                              className="absolute -bottom-1 -left-1 text-emerald-500 bg-white rounded-full"
                            />
                          </div>

                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-extrabold text-slate-900">
                                {offer.name}
                              </h3>

                              {offer.recommended && (
                                <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200/70 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                                  <IoStar
                                    size={11}
                                    className="text-amber-500"
                                  />
                                  العرض الموصى به
                                </span>
                              )}

                              {offer.roleBadge && (
                                <span className="bg-slate-100 text-slate-600 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                                  {offer.roleBadge}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                              {offer.role && <span>{offer.role}</span>}
                              {offer.role && (
                                <span className="text-slate-300">•</span>
                              )}
                              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-md">
                                <IoStar size={12} className="text-amber-500" />
                                {offer.rating} ({offer.reviews} تقييم)
                              </span>
                              <span className="text-slate-300">•</span>
                              <span>{offer.completedJobs}</span>
                              {!offer.recommended && (
                                <>
                                  <span className="text-slate-300">•</span>
                                  <span>{offer.distanceText}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="sm:text-left shrink-0 flex sm:flex-col items-baseline sm:items-end justify-between border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                          <span className="text-[11px] text-slate-400">
                            {offer.priceLabel}
                          </span>
                          <div>
                            <span className="text-2xl font-extrabold text-[#006B96]">
                              {offer.price}
                            </span>{" "}
                            <span className="text-xs font-bold text-slate-600">
                              ر.س
                            </span>
                          </div>
                          <span
                            className={`text-[11px] font-semibold mt-0.5 ${
                              offer.priceNoteGreen
                                ? "text-emerald-600"
                                : "text-slate-400"
                            }`}
                          >
                            {offer.priceNote}
                          </span>
                        </div>
                      </div>

                      {/* رسالة وتفاصيل العرض */}
                      <div className="bg-[#F4F8FC] border border-slate-200/60 rounded-xl p-4 space-y-3">
                        {offer.recommended && (
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#006B96]">
                            <IoChatbubbleEllipsesOutline size={14} />
                            تفاصيل وملاحظة العرض من الفني
                          </p>
                        )}

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {offer.message}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-slate-500 pt-1">
                          <span className="inline-flex items-center gap-1">
                            <IoTimeOutline
                              size={14}
                              className="text-[#006B96]"
                            />
                            الموعد المقترح:{" "}
                            <strong className="text-slate-700">
                              {offer.proposedTime}
                            </strong>
                          </span>

                          <span className="inline-flex items-center gap-1">
                            <IoShieldCheckmarkOutline
                              size={14}
                              className="text-emerald-600"
                            />
                            ضمان الصيانة:{" "}
                            <strong className="text-slate-700">
                              {offer.warranty}
                            </strong>
                          </span>

                          {offer.recommended && (
                            <span className="inline-flex items-center gap-1">
                              <IoLocationOutline
                                size={14}
                                className="text-slate-400"
                              />
                              {offer.distanceText}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2.5">
                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-1.5 bg-[#E9F3FA] hover:bg-[#DCECF8] text-[#006B96] text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                        >
                          <IoChatbubbleEllipsesOutline size={16} />
                          <span>
                            {offer.recommended
                              ? "محادثة فورية مع الفني"
                              : "محادثة"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAccept(offer)}
                          disabled={isCancelled || Boolean(acceptedOfferId)}
                          className={`inline-flex items-center justify-center gap-1.5 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors ${
                            isAccepted
                              ? "bg-emerald-600 cursor-default"
                              : offer.recommended
                                ? "bg-[#F97316] hover:bg-[#EA580C] cursor-pointer disabled:opacity-50"
                                : "bg-[#006B96] hover:bg-[#00557A] cursor-pointer disabled:opacity-50"
                          }`}
                        >
                          <IoCheckmarkCircle size={17} />
                          <span>
                            {isAccepted
                              ? "تم قبول العرض ✓"
                              : offer.recommended
                                ? "قبول العرض ودفع العربون"
                                : "قبول العرض"}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">
                  حالة الطلب والجدول الزمني
                </h2>
                <span className="w-2.5 h-2.5 rounded-full bg-[#0095CE]" />
              </div>

              <ol className="relative space-y-5 before:content-[''] before:absolute before:top-3 before:bottom-3 before:right-3.5 before:w-0.5 before:bg-slate-200">
                {steps.map((step) => (
                  <li
                    key={step.num}
                    className="relative flex items-start gap-3.5"
                  >
                    <span
                      className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        step.state === "done"
                          ? "bg-emerald-500 text-white"
                          : step.state === "active"
                            ? "bg-[#0095CE] text-white ring-4 ring-[#0095CE]/20"
                            : "bg-slate-100 text-slate-400 border border-slate-200"
                      }`}
                    >
                      {step.state === "done" ? (
                        <IoCheckmarkCircle size={18} />
                      ) : (
                        step.num
                      )}
                    </span>

                    <div className="min-w-0 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={`text-xs sm:text-sm font-bold ${
                            step.state === "pending"
                              ? "text-slate-400"
                              : step.state === "active"
                                ? "text-[#006B96]"
                                : "text-slate-900"
                          }`}
                        >
                          {step.title}
                        </p>
                        {step.badge && (
                          <span className="text-[10px] font-bold bg-[#E6F4FB] text-[#006B96] px-2 py-0.5 rounded-full">
                            {step.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {step.subtitle}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <IoLocationOutline size={18} className="text-[#006B96]" />
                  <h2 className="text-base font-extrabold text-slate-900">
                    موقع الصيانة المحفوظ
                  </h2>
                </div>
                <Link
                  to="/new-order"
                  className="text-xs font-bold text-[#0095CE] hover:underline"
                >
                  تعديل
                </Link>
              </div>

              <div className="relative h-40 rounded-xl overflow-hidden border border-slate-200/80 bg-[#EAF2FA]">
                <iframe
                  title="موقع الصيانة"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=46.6100%2C24.8000%2C46.7100%2C24.8600&layer=mapnik"
                  className="w-full h-full border-0 opacity-65 pointer-events-none"
                  loading="lazy"
                />

                <div className="absolute inset-x-2.5 bottom-2.5 bg-white/95 backdrop-blur-xs rounded-xl p-2.5 shadow-sm border border-slate-200/70 flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#E9F5FC] text-[#006B96] flex items-center justify-center shrink-0">
                    <IoLocationOutline size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate">
                      {order.addressTitle}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {order.addressDetails}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F4F7FA] rounded-xl p-3 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
                <IoLockClosedOutline
                  size={15}
                  className="text-[#006B96] shrink-0 mt-0.5"
                />
                <span>
                  لا يظهر موقع المنزل الدقيق للفنيين إلا بعد قبول العرض النهائي.
                </span>
              </div>
            </section>

            <section className="rounded-2xl bg-[#ECF7F2] border border-emerald-200/80 p-5 space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <IoShieldCheckmarkOutline size={21} />
                </span>
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold text-emerald-950">
                    ضمان حماية العميل 100%
                  </h2>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    حماية الدفع المشروط (Escrow)
                  </p>
                </div>
              </div>

              <p className="text-xs text-emerald-900/80 leading-relaxed">
                لا يتم تسليم أي مبالغ مالية للحرفي إلا بعد حضور الفني ومعاينة
                الإصلاح بنجاح، وتأكيدك التام على جودة التركيب وعدم وجود تسريبات.
              </p>

              <div className="pt-2.5 border-t border-emerald-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-emerald-800">
                <span className="inline-flex items-center gap-1">
                  <IoShieldCheckmarkOutline size={14} />
                  ضمان الصيانة الذهبي
                </span>
                <span className="inline-flex items-center gap-1">
                  <IoRefreshOutline size={14} />
                  إعادة العمل مجاناً
                </span>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
                  <IoHeadsetOutline size={21} />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900">
                    هل تحتاج لمساعدة عاجلة؟
                  </h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    فريق خدمة عملاء مهارتي متواجد لخدمتك على مدار الساعة
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#F1F5F9] hover:bg-slate-200/80 text-slate-700 text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <IoCallOutline size={15} />
                  <span>اتصال بالدعم</span>
                </button>

                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <IoLogoWhatsapp size={15} />
                  <span>واتساب مهارتي</span>
                </button>
              </div>
            </section>
          </aside>
        </div>
      </div>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="إغلاق"
              className="absolute top-3 left-3 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center cursor-pointer"
            >
              <IoClose size={20} />
            </button>
            <img
              src={selectedImage}
              alt="معاينة الصورة"
              className="w-full max-h-[80vh] object-contain bg-slate-950"
            />
          </div>
        </div>
      )}
    </div>
  );
}