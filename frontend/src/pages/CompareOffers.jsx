import { useMemo, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import {
  IoBuildOutline,
  IoCallOutline,
  IoCardOutline,
  IoChatbubbleEllipsesOutline,
  IoCheckmarkCircle,
  IoCheckmarkCircleOutline,
  IoChevronBack,
  IoCloseCircleOutline,
  IoDocumentTextOutline,
  IoFlashOutline,
  IoGridOutline,
  IoHeadsetOutline,
  IoHelpCircleOutline,
  IoIdCardOutline,
  IoLayersOutline,
  IoNavigateOutline,
  IoPersonOutline,
  IoRibbonOutline,
  IoShieldCheckmarkOutline,
  IoStar,
  IoTimeOutline,
} from "react-icons/io5";

const DEFAULT_ORDER = {
  id: "MR-84920",
  title: "تسرب مياه تحت حوض المطبخ وتغيير صمامات الزاوية",
  category: "سباكة",
  location: "حي الملقا، الرياض",
  status: "open",
};

const COMPARE_OFFERS = [
  {
    id: "offer-1",
    shortName: "أحمد",
    name: "م. أحمد منصور",
    role: "",
    verifiedBadge: "معتمد ومفحوص",
    topBadge: "العرض الأفضل تقييماً وقيمة",
    topBadgeType: "best",
    tableHeaderLabel: "م. أحمد منصور (الأفضل قيمة ★)",
    featured: true,
    rating: 4.94,
    reviews: 124,
    jobsLabel: "+850 مهمة مكتملة",
    jobsIcon: "check",
    price: 120,
    priceSubLabel: "شامل الكشفية والقطع",
    priceSubHighlight: "blue",
    arrivalTitle: "غداً 04:30 عصراً",
    arrivalSubtitle: "بعد 26 ساعة (يبعد 3.2 كم)",
    arrivalUrgent: false,
    warrantyBadge: "30 يوماً ضمان ذهبي مكتوب",
    warrantyBadgeClass: "bg-[#E6F4FB] text-[#006B96]",
    notes:
      "قطع غيار أصلية إيطالية مع استبدال مانع التسريب واختبار ضغط المياه قبل المغادرة للتأكد التام.",
    ctaLabel: "قبول العرض ودفع 120 ر.س",
    tableCtaLabel: "اختيار أحمد (120 ر.س)",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",
    table: {
      verification: "موثق 100% (أبشر)",
      materials: "شاملة بالكامل (محابس إيطالية)",
      materialsClass: "text-[#006B96] font-bold",
      warranty: "30 يوماً (استبدال فوري مجاني)",
      warrantyClass: "text-[#006B96] font-extrabold",
      distanceTime: "غداً 04:30 م (يبعد 3.2 كم)",
      distanceClass: "text-slate-700 font-semibold",
      cancellation: "إلغاء مجاني حتى ساعتين قبل الموعد",
      contact: "اتصال ومحادثة فورية مشفرة",
      contactIcon: "call",
      contactClass: "text-[#006B96] font-semibold",
    },
  },
  {
    id: "offer-2",
    shortName: "سالم",
    name: "سالم باوزير",
    role: "سباك محترف وتركيبات",
    verifiedBadge: "",
    topBadge: "السعر الأوفر 💰",
    topBadgeType: "cheapest",
    tableHeaderLabel: "سالم باوزير (الأوفر 💰)",
    featured: false,
    rating: 4.95,
    reviews: 88,
    jobsLabel: "540 مهمة",
    jobsIcon: "check",
    price: 110,
    priceSubLabel: "شامل أجور اليد والوصلات",
    priceSubHighlight: "neutral",
    arrivalTitle: "غداً صباحاً 10:00 ص",
    arrivalSubtitle: "يبعد 7 كم عن موقعك",
    arrivalUrgent: false,
    warrantyBadge: "30 يوماً حماية الصيانة",
    warrantyBadgeClass: "bg-slate-100 text-slate-600",
    notes:
      "استبدال ليات ألمانية مع تفلون عالي الجودة وفحص السيفون وحلقات الجلب المطاطية.",
    ctaLabel: "قبول هذا العرض (110 ر.س)",
    tableCtaLabel: "اختيار سالم (110 ر.س)",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",
    table: {
      verification: "موثق 100% (أبشر)",
      materials: "شاملة الوصلات والتفلون الألماني",
      materialsClass: "text-slate-700 font-medium",
      warranty: "30 يوماً صيانة متكررة",
      warrantyClass: "text-slate-700 font-medium",
      distanceTime: "غداً 10:00 ص (يبعد 7 كم)",
      distanceClass: "text-slate-700 font-medium",
      cancellation: "إلغاء مجاني حتى 4 ساعات قبل الموعد",
      contact: "محادثة نصية وفويس نوت",
      contactIcon: "chat",
      contactClass: "text-slate-600 font-medium",
    },
  },
  {
    id: "offer-3",
    shortName: "إبراهيم",
    name: "إبراهيم الشريف",
    role: "فني صيانة عامة وسريعة",
    verifiedBadge: "",
    topBadge: "الأسرع حضوراً ⚡",
    topBadgeType: "fastest",
    tableHeaderLabel: "إبراهيم الشريف (الأسرع ⚡)",
    featured: false,
    rating: 4.88,
    reviews: 42,
    jobsLabel: "وصول خلال ساعتين",
    jobsIcon: "time",
    price: 135,
    priceSubLabel: "خدمة طارئة سريعة",
    priceSubHighlight: "orange",
    arrivalTitle: "اليوم خلال ساعتين (06:00 م)",
    arrivalSubtitle: "متواجد بالقرب منك (2.4 كم)",
    arrivalUrgent: true,
    warrantyBadge: "45 يوماً ضمان موسع",
    warrantyBadgeClass: "bg-slate-100 text-slate-700",
    notes:
      "فحص شامل للمغسلة ومواسير الصرف الجدارية واستبدال المحابس المهترئة فوراً.",
    ctaLabel: "قبول هذا العرض (135 ر.س)",
    tableCtaLabel: "اختيار إبراهيم (135 ر.س)",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",
    table: {
      verification: "موثق 100% (أبشر)",
      materials: "أجور يد مع الفحص + المواد حسب الفاتورة",
      materialsClass: "text-slate-700 font-medium",
      warranty: "45 يوماً ضمان شامل",
      warrantyClass: "text-amber-700 font-extrabold",
      distanceTime: "اليوم خلال ساعتين (يبعد 2.4 كم) ⚡",
      distanceClass: "text-[#F97316] font-extrabold",
      cancellation: "إلغاء مجاني خلال 20 دقيقة من القبول",
      contact: "اتصال هاتفي مباشر فوري",
      contactIcon: "call",
      contactClass: "text-[#006B96] font-semibold",
    },
  },
];

const TOP_BADGE_STYLES = {
  best: "bg-[#F97316] text-white shadow-xs",
  cheapest: "bg-[#E6F4FB] text-[#006B96] border border-[#CDE6F5]",
  fastest: "bg-[#FCECE2] text-[#C2541A] border border-[#F8D4BE]",
};

export default function CompareOffers({ orders = [], onAcceptOffer }) {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState("side-by-side");
  const [localAcceptedId, setLocalAcceptedId] = useState(null);
  const [rejectedAll, setRejectedAll] = useState(false);
  const [toast, setToast] = useState("");

  // جلب بيانات الطلب من App أو من حالة التنقل أو الافتراضي
  const order = useMemo(() => {
    const found =
      orders.find((o) => o.id === orderId) || location.state?.order || null;
    if (!found) return DEFAULT_ORDER;

    return {
      ...DEFAULT_ORDER,
      id: found.id || DEFAULT_ORDER.id,
      title: found.title || DEFAULT_ORDER.title,
      category: found.category || DEFAULT_ORDER.category,
      location: found.location || DEFAULT_ORDER.location,
      status: found.status || "open",
      acceptedOfferId: found.acceptedOfferId || null,
    };
  }, [orders, orderId, location.state]);

  const acceptedOfferId = order.acceptedOfferId || localAcceptedId;

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const handleSelectOffer = (offer) => {
    if (rejectedAll) return;
    navigate(`/orders/${order.id}/checkout`, {
      state: { order, offer },
    });
  };

  const handleRejectAll = () => {
    setRejectedAll(true);
    setLocalAcceptedId(null);
    triggerToast(
      "تم رفض العروض الحالية وإرسال إشعار لفنيين جدد لتقديم عروضهم.",
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F7FA] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* المسار العلوي + شارة المرحلة */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="مسار التنقل"
            className="flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link
              to="/orders"
              className="hover:text-[#006B96] transition-colors font-medium"
            >
              طلباتي النشطة
            </Link>
            <IoChevronBack size={12} className="text-slate-400" />
            <Link
              to={`/orders/${order.id}`}
              className="font-bold text-slate-800 hover:text-[#006B96] transition-colors"
            >
              طلب صيانة {order.category} #{order.id}
            </Link>
          </nav>

          <span className="inline-flex items-center gap-2 bg-[#E6F4FB] text-[#006B96] text-xs font-bold px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#0095CE]" />
            <span>المرحلة: استلام ومقارنة عروض الفنيين</span>
          </span>
        </div>

        {toast && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <IoCheckmarkCircle
                size={18}
                className="text-emerald-600 shrink-0"
              />
              {toast}
            </span>
            {acceptedOfferId && (
              <Link
                to={`/orders/${order.id}`}
                className="text-xs font-extrabold text-[#006B96] hover:underline shrink-0"
              >
                العودة لمتابعة الطلب ←
              </Link>
            )}
          </div>
        )}

        <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                مقارنة عروض الأسعار الواردة
              </h1>
              <span className="bg-[#E6F4FB] text-[#006B96] text-xs font-bold px-2.5 py-0.5 rounded-full">
                {COMPARE_OFFERS.length} عروض متنافسة
              </span>
              <span className="text-xs font-semibold text-slate-400" dir="ltr">
                #{order.id} :رقم الطلب
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500">
              {order.title} • {order.location}
            </p>
          </div>

          <div className="inline-flex items-center bg-[#EEF3F8] rounded-xl p-1 self-start lg:self-center shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("side-by-side")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "side-by-side"
                  ? "bg-white text-[#006B96] shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <IoGridOutline size={15} />
              <span>مقارنة جنباً إلى جنب</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "cards"
                  ? "bg-white text-[#006B96] shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <IoLayersOutline size={15} />
              <span>البطاقات المنفصلة</span>
            </button>
          </div>
        </section>

        {/* بانر حماية المشتري Escrow */}
        <section className="bg-[#EBF4FA] border border-[#D4E7F4] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#005E84] text-white flex items-center justify-center shrink-0 shadow-xs">
              <IoShieldCheckmarkOutline size={21} />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                ضمان حماية المشتري وإيداع الضمان (Escrow Protection)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                جميع المبالغ المدفوعة تظل محفوظة بأمان في حساب وسيط بنكي ولا
                تحول إلى الفني حتى تؤكد اكتمال الصيانة بنجاح ورضاك 100%.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006B96] shrink-0 self-start sm:self-center">
            <span>ضمان مهارتي الذهبي</span>
            <IoShieldCheckmarkOutline size={16} />
          </span>
        </section>

        <section
          className={
            viewMode === "side-by-side"
              ? "grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2"
              : "flex flex-col gap-5 pt-2 max-w-3xl mx-auto"
          }
        >
          {COMPARE_OFFERS.map((offer) => {
            const isAccepted = acceptedOfferId === offer.id;

            return (
              <article
                key={offer.id}
                className={`relative bg-white rounded-2xl p-5 pt-7 flex flex-col justify-between gap-4 transition-all ${
                  offer.featured
                    ? "border-2 border-[#0095CE]/45 shadow-md"
                    : "border border-slate-200/80 shadow-xs hover:shadow-md"
                }`}
              >
                <div className="absolute -top-3.5 right-5">
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full ${TOP_BADGE_STYLES[offer.topBadgeType]}`}
                  >
                    {offer.topBadgeType === "best" && <IoStar size={12} />}
                    {offer.topBadge}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={offer.avatar}
                          alt={offer.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                        />
                        <IoCheckmarkCircle
                          size={17}
                          className="absolute -bottom-1 -left-1 text-[#0095CE] bg-white rounded-full"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-slate-900 truncate">
                          {offer.name}
                        </h3>
                        {offer.verifiedBadge ? (
                          <span className="inline-block mt-1 text-[10px] font-bold bg-[#E6F4FB] text-[#006B96] px-2 py-0.5 rounded-full">
                            {offer.verifiedBadge}
                          </span>
                        ) : (
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            {offer.role}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`shrink-0 mt-1 ${
                        offer.topBadgeType === "best"
                          ? "text-[#0095CE]"
                          : offer.topBadgeType === "fastest"
                            ? "text-[#F97316]"
                            : "text-slate-400"
                      }`}
                    >
                      {offer.topBadgeType === "best" && (
                        <IoRibbonOutline size={21} />
                      )}
                      {offer.topBadgeType === "cheapest" && (
                        <IoCheckmarkCircleOutline size={21} />
                      )}
                      {offer.topBadgeType === "fastest" && (
                        <IoFlashOutline size={21} />
                      )}
                    </span>
                  </div>

                  <div className="bg-[#F4F7FA] rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                      <IoStar size={14} className="text-amber-500" />
                      {offer.rating}
                      <span className="text-slate-500 font-medium">
                        ({offer.reviews} تقييم)
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-slate-600 font-semibold">
                      {offer.jobsIcon === "time" ? (
                        <IoTimeOutline size={14} className="text-slate-500" />
                      ) : (
                        <IoCheckmarkCircleOutline
                          size={14}
                          className="text-slate-500"
                        />
                      )}
                      {offer.jobsLabel}
                    </span>
                  </div>

                  <div
                    className={`rounded-2xl p-4 flex items-center justify-between gap-3 ${
                      offer.featured
                        ? "bg-[#E6F3FB] border border-[#CFE7F7]"
                        : "bg-[#F4F7FA] border border-slate-200/60"
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-medium text-slate-500">
                        تكلفة العمل الإجمالية
                      </p>
                      <p
                        className={`text-xs font-bold mt-0.5 ${
                          offer.priceSubHighlight === "blue"
                            ? "text-[#006B96]"
                            : offer.priceSubHighlight === "orange"
                              ? "text-[#C2541A]"
                              : "text-slate-600"
                        }`}
                      >
                        {offer.priceSubLabel}
                      </p>
                    </div>

                    <div className="text-left shrink-0">
                      <span
                        className={`text-2xl sm:text-3xl font-extrabold ${
                          offer.featured ? "text-[#006B96]" : "text-slate-900"
                        }`}
                      >
                        {offer.price}
                      </span>{" "}
                      <span className="text-xs font-bold text-slate-600">
                        ر.س
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 shrink-0">
                        <IoTimeOutline size={15} className="text-[#0095CE]" />
                        وقت الوصول المقترح
                      </span>
                      <div className="text-left">
                        <p
                          className={`font-extrabold ${
                            offer.arrivalUrgent
                              ? "text-[#F97316]"
                              : "text-slate-800"
                          }`}
                        >
                          {offer.arrivalTitle}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {offer.arrivalSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 shrink-0">
                        <IoShieldCheckmarkOutline
                          size={15}
                          className="text-[#0095CE]"
                        />
                        مدة الضمان المعتمد
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${offer.warrantyBadgeClass}`}
                      >
                        {offer.warrantyBadge}
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#F4F8FC] border border-slate-200/60 rounded-xl p-3.5 space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#006B96]">
                      <IoDocumentTextOutline size={14} />
                      ملاحظات وخطة الفني:
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {offer.notes}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSelectOffer(offer)}
                    disabled={rejectedAll || Boolean(acceptedOfferId)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold text-white transition-colors ${
                      isAccepted
                        ? "bg-emerald-600 cursor-default"
                        : "bg-[#F97316] hover:bg-[#EA580C] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    }`}
                  >
                    {isAccepted ? (
                      <>
                        <IoCheckmarkCircle size={18} />
                        <span>تم قبول هذا العرض ✓</span>
                      </>
                    ) : (
                      <>
                        <IoCardOutline size={17} />
                        <span>{offer.ctaLabel}</span>
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#EEF4FA] hover:bg-[#E0ECF7] text-[#006B96] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <IoChatbubbleEllipsesOutline size={15} />
                      <span>محادثة فورية</span>
                    </button>

                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F4F7FA] hover:bg-slate-200/70 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <IoPersonOutline size={15} />
                      <span>الملف الشخصي</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200/75 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <IoGridOutline size={19} className="text-[#006B96]" />
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                جدول المقارنة المعياري الدقيق
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              مقارنة العوامل الأساسية والضمانات لاختيار مدروس ومطمئن
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-190 text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#EEF4FA] border-b border-slate-200/70 text-slate-700">
                  <th className="py-3.5 px-5 text-right font-extrabold w-1/4">
                    المعيار / الخاصية
                  </th>
                  {COMPARE_OFFERS.map((offer) => (
                    <th
                      key={offer.id}
                      className={`py-3.5 px-4 text-center font-extrabold w-1/4 ${
                        offer.featured
                          ? "bg-[#E2F1FB] text-[#006B96]"
                          : "text-slate-800"
                      }`}
                    >
                      {offer.tableHeaderLabel}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-4 px-5 font-bold text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <IoIdCardOutline
                        size={17}
                        className="text-[#006B96] shrink-0"
                      />
                      فحص الهوية والسجل الجنائي
                    </span>
                  </td>
                  {COMPARE_OFFERS.map((offer) => (
                    <td
                      key={offer.id}
                      className={`py-4 px-4 text-center ${
                        offer.featured ? "bg-[#F5FAFE]" : ""
                      }`}
                    >
                      <span className="inline-flex items-center gap-1 bg-[#E6F4FB] text-[#006B96] text-xs font-bold px-3 py-1 rounded-full">
                        <IoCheckmarkCircleOutline size={14} />
                        {offer.table.verification}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-5 font-bold text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <IoBuildOutline
                        size={17}
                        className="text-[#006B96] shrink-0"
                      />
                      شمولية المواد وقطع الغيار
                    </span>
                  </td>
                  {COMPARE_OFFERS.map((offer) => (
                    <td
                      key={offer.id}
                      className={`py-4 px-4 text-center text-xs ${
                        offer.featured ? "bg-[#F5FAFE]" : ""
                      } ${offer.table.materialsClass}`}
                    >
                      {offer.table.materials}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-5 font-bold text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <IoShieldCheckmarkOutline
                        size={17}
                        className="text-[#006B96] shrink-0"
                      />
                      مدة الضمان المعتمد للتسرب
                    </span>
                  </td>
                  {COMPARE_OFFERS.map((offer) => (
                    <td
                      key={offer.id}
                      className={`py-4 px-4 text-center text-xs ${
                        offer.featured ? "bg-[#F5FAFE]" : ""
                      } ${offer.table.warrantyClass}`}
                    >
                      {offer.table.warranty}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-5 font-bold text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <IoNavigateOutline
                        size={17}
                        className="text-[#006B96] shrink-0"
                      />
                      المسافة وموعد الوصول
                    </span>
                  </td>
                  {COMPARE_OFFERS.map((offer) => (
                    <td
                      key={offer.id}
                      className={`py-4 px-4 text-center text-xs ${
                        offer.featured ? "bg-[#F5FAFE]" : ""
                      } ${offer.table.distanceClass}`}
                    >
                      {offer.table.distanceTime}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-5 font-bold text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <IoCloseCircleOutline
                        size={17}
                        className="text-[#006B96] shrink-0"
                      />
                      سياسة الإلغاء واسترجاع العربون
                    </span>
                  </td>
                  {COMPARE_OFFERS.map((offer) => (
                    <td
                      key={offer.id}
                      className={`py-4 px-4 text-center text-xs text-slate-600 ${
                        offer.featured ? "bg-[#F5FAFE]" : ""
                      }`}
                    >
                      {offer.table.cancellation}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-5 font-bold text-slate-800">
                    <span className="inline-flex items-center gap-2">
                      <IoCallOutline
                        size={17}
                        className="text-[#006B96] shrink-0"
                      />
                      الاتصال والمحادثة المباشرة
                    </span>
                  </td>
                  {COMPARE_OFFERS.map((offer) => (
                    <td
                      key={offer.id}
                      className={`py-4 px-4 text-center text-xs ${
                        offer.featured ? "bg-[#F5FAFE]" : ""
                      } ${offer.table.contactClass}`}
                    >
                      <span className="inline-flex items-center justify-center gap-1.5">
                        {offer.table.contactIcon === "chat" ? (
                          <IoChatbubbleEllipsesOutline size={14} />
                        ) : (
                          <IoCallOutline size={14} />
                        )}
                        {offer.table.contact}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="bg-[#F8FAFC]">
                  <td className="py-4 px-5 font-bold text-slate-500 text-xs">
                    القرار النهائي:
                  </td>
                  {COMPARE_OFFERS.map((offer) => {
                    const isAccepted = acceptedOfferId === offer.id;
                    return (
                      <td
                        key={offer.id}
                        className={`py-4 px-4 text-center ${
                          offer.featured ? "bg-[#EEF7FD]" : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectOffer(offer)}
                          disabled={rejectedAll || Boolean(acceptedOfferId)}
                          className={`w-full max-w-50 py-2.5 px-4 rounded-xl text-xs font-extrabold transition-colors ${
                            isAccepted
                              ? "bg-emerald-600 text-white cursor-default"
                              : offer.featured
                                ? "bg-[#F97316] hover:bg-[#EA580C] text-white cursor-pointer disabled:opacity-50"
                                : offer.topBadgeType === "fastest"
                                  ? "bg-[#E9F1FA] hover:bg-[#DCEAF7] text-[#C2541A] cursor-pointer disabled:opacity-50"
                                  : "bg-[#E9F1FA] hover:bg-[#DCEAF7] text-[#006B96] cursor-pointer disabled:opacity-50"
                          }`}
                        >
                          {isAccepted ? "تم الاختيار ✓" : offer.tableCtaLabel}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-[#E6F4FB] text-[#006B96] flex items-center justify-center shrink-0">
              <IoHelpCircleOutline size={21} />
            </span>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-900">
                كيف يعمل دفع العربون وضمان مهارتي؟
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                عند قبول العرض، يتم تجميد المبلغ في المحفظة المؤقتة. لا يتم صرف
                أي مستحقات للفني حتى يقوم بإنهاء العمل ورفع صورة الفحص النهائي
                والموافقة منك برمز التأكيد (OTP).
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/75 shadow-xs p-5 flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
              <IoBuildOutline size={20} />
            </span>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-900">
                ماذا لو اكتشف الفني أعطالاً إضافية في الموقع؟
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                يلتزم الفني بطلب موافقتك الرقمية عبر التطبيق قبل إجراء أي تعديل
                على التسعيرة أو شراء قطع إضافية، مع إرفاق فاتورة الشراء الأصلية
                مباشرة.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#EAF1F8] border border-[#D8E6F3] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span className="w-11 h-11 rounded-full bg-white text-[#006B96] flex items-center justify-center shrink-0 shadow-xs">
              <IoHeadsetOutline size={22} />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                هل تحتاج لمساعدة في اختيار العرض الأنسب؟
              </h2>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                فريق استشاريي مهارتي متواجد لمراجعة عروض الأسعار معك ومساعدتك في
                اختيار الفني الأفضل دون أي رسوم إضافية.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              className="inline-flex items-center gap-2 bg-[#005E84] hover:bg-[#004A68] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <IoChatbubbleEllipsesOutline size={16} />
              <span>تواصل مع الدعم الفني فوراً</span>
            </button>

            <button
              type="button"
              onClick={handleRejectAll}
              disabled={rejectedAll || Boolean(acceptedOfferId)}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>
                {rejectedAll ? "تم طلب عروض جديدة" : "رفض الكل وطلب عروض أخرى"}
              </span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
