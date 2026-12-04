import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  IoAddCircleOutline,
  IoAlertCircleOutline,
  IoArrowBack,
  IoBrushOutline,
  IoBuildOutline,
  IoBulbOutline,
  IoChatbubbleEllipsesOutline,
  IoCheckmarkCircle,
  IoCheckmarkCircleOutline,
  IoChevronBack,
  IoClipboardOutline,
  IoCubeOutline,
  IoDocumentTextOutline,
  IoEyeOutline,
  IoFlashOutline,
  IoHammerOutline,
  IoHeadsetOutline,
  IoLocationOutline,
  IoLockClosedOutline,
  IoNavigateOutline,
  IoPersonOutline,
  IoPricetagOutline,
  IoShieldCheckmarkOutline,
  IoSnowOutline,
  IoStar,
  IoTimeOutline,
  IoWalletOutline,
  IoWarningOutline,
} from "react-icons/io5";

const CATEGORY_STYLE = {
  plumbing: { icon: IoBuildOutline, box: "bg-blue-50 text-blue-600" },
  electricity: { icon: IoFlashOutline, box: "bg-amber-50 text-amber-500" },
  ac: { icon: IoSnowOutline, box: "bg-sky-50 text-sky-500" },
  carpentry: { icon: IoHammerOutline, box: "bg-orange-50 text-orange-600" },
  painting: { icon: IoBrushOutline, box: "bg-purple-50 text-purple-600" },
  appliances: { icon: IoCubeOutline, box: "bg-emerald-50 text-emerald-600" },
};

const DEFAULT_ACTIVE_ORDERS = [
];

const INITIAL_OFFERS = [
  {
    id: 1,
    name: "م. طارق السعيد",
    role: "فني سباكة وكشف تسربات • خبرة 8 سنوات",
    price: 140,
    rating: "4.9",
    reviews: "84 تقييم",
    distance: "على بعد 3.2 كم",
    availability: "متاح خلال ساعة",
    availabilityClass: "bg-emerald-50 text-emerald-600",
    availabilityDot: "bg-emerald-500",
    message:
      "جاهز للكشف بالأجهزة الإلكترونية بدون تكسير ومعالجة التسريب مع تقديم ضمان شهر على الإصلاح.",
    orderRef: "للطلب: تسريب مياه مخفي (MH-9044)",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: 2,
    name: "خالد الخالدي",
    role: "تمديدات صحية وصيانة عامة",
    price: 120,
    rating: "4.6",
    reviews: "44 تقييم",
    distance: "على بعد 5.1 كم",
    availability: "متاح غداً صباحاً",
    availabilityClass: "bg-sky-50 text-sky-600",
    availabilityDot: "bg-sky-500",
    message:
      "يشمل العرض فحص الخطوط وتبديل الجلب والقطع التالفة، القطع الأصلية متوفرة بفاتورة منفصلة.",
    orderRef: "للطلب: تسريب مياه مخفي (MH-9044)",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",
  },
];

const QUICK_ACTIONS = [
  {
    id: 1,
    title: "طلب فني طارئ وعاجل",
    subtitle: "وصول خلال 45 دقيقة كحد أقصى",
    icon: IoWarningOutline,
    iconBoxClass: "bg-orange-100 text-orange-500",
    to: "/new-order",
  },
  {
    id: 2,
    title: "استعراض الفواتير والمدفوعات",
    subtitle: "تحميل الفواتير الضريبية الرسمية",
    icon: IoDocumentTextOutline,
    iconBoxClass: "bg-sky-100 text-sky-600",
    to: "/orders",
  },
  {
    id: 3,
    title: "الدعم الفني المباشر (واتساب)",
    subtitle: "فريق خدمة العملاء متصل الآن",
    icon: IoHeadsetOutline,
    iconBoxClass: "bg-emerald-100 text-emerald-600",
    to: null,
  },
  {
    id: 4,
    title: "إدارة وتحديث العناوين",
    subtitle: "الرياض، حي الياسمين (الرئيسي)",
    icon: IoLocationOutline,
    iconBoxClass: "bg-slate-200/70 text-slate-600",
    to: "/new-order",
  },
];

const buttonVariants = {
  primary: "bg-[#006B96] hover:bg-[#00587C] text-white",
  orange: "bg-[#F97316] hover:bg-[#EA580C] text-white",
  outline: "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200",
};

export default function Dashboard({ log, user, orders = [] }) {
  const [acceptedOfferIds, setAcceptedOfferIds] = useState([]);

  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");
  const displayName = log && fullname ? fullname : "ضيف مهارتي";
  const firstName = user?.fname || "عميلنا العزيز";
  const userLocation = user?.address || "الرياض، حي الياسمين";

  const allActiveOrders = useMemo(() => {
    const mappedNewOrders = orders
      .filter((o) => o.status !== "completed" && o.status !== "cancelled")
      .map((o) => {
        const style = CATEGORY_STYLE[o.categoryId] || CATEGORY_STYLE.plumbing;
        return {
          id: o.id.endsWith("#") ? o.id : `${o.id}#`,
          title: o.title,
          status: o.statusLabel || "مفتوح وبانتظار العروض",
          statusClass: "bg-sky-50 text-sky-600",
          statusDot: "bg-sky-500",
          icon: style.icon,
          iconBoxClass: style.box,
          time: o.metaTime || "الآن",
          urgent: o.urgent || "",
          technician: o.location ? `الموقع: ${o.location}` : "",
          actions: [
            {
              label: "عرض التفاصيل",
              variant: "primary",
              to: `/orders/${o.id}`,
            },
          ],
        };
      });

    return [...mappedNewOrders, ...DEFAULT_ACTIVE_ORDERS];
  }, [orders]);

  const completedNewCount = orders.filter(
    (o) => o.status === "completed",
  ).length;
  const pendingOffersCount = Math.max(
    0,
    5 -
      acceptedOfferIds.length +
      orders.reduce((sum, o) => sum + (o.offersCount || 0), 0),
  );

  const stats = useMemo(
    () => [
      {
        id: 1,
        value: String(allActiveOrders.length),
        label: "الطلبات المفتوحة والنشطة",
        badge: "تنبيه نشط",
        badgeClass: "bg-amber-50 text-amber-600",
        dotClass: "bg-amber-500",
        icon: IoClipboardOutline,
        iconBoxClass: "bg-amber-50 text-amber-500",
        footerIcon: IoTimeOutline,
        footerIconClass: "text-sky-500",
        footerText:
          orders.length > 0
            ? `أحدث طلب: ${orders[0].title}`
            : "زيارة فحص مجدولة اليوم 4:30 م",
      },
      {
        id: 2,
        value: String(12 + completedNewCount),
        subValue: "100% نجاح",
        label: "الأعمال والطلبات المكتملة",
        badge: "4.9",
        badgeIcon: IoStar,
        badgeClass: "bg-amber-50 text-amber-600",
        icon: IoCheckmarkCircleOutline,
        iconBoxClass: "bg-emerald-50 text-emerald-500",
        footerIcon: IoShieldCheckmarkOutline,
        footerIconClass: "text-emerald-500",
        footerText: "مغطاة بالضمان الذهبي 30 يوماً",
      },
      {
        id: 3,
        value: String(pendingOffersCount),
        label: "عروض الأسعار المعلقة",
        badge: "جديدة الآن",
        badgeClass: "bg-sky-50 text-sky-600",
        dotClass: "bg-sky-500",
        icon: IoPricetagOutline,
        iconBoxClass: "bg-sky-50 text-sky-500",
        footerIcon: IoEyeOutline,
        footerIconClass: "text-sky-500",
        footerText: "أقل عرض يبدأ من 90 ر.س",
      },
      {
        id: 4,
        value: "3,450",
        unit: "ر.س",
        label: "إجمالي المصروفات على الصيانة",
        badge: "محفظة مهارتي",
        badgeClass: "bg-slate-100 text-slate-600",
        icon: IoWalletOutline,
        iconBoxClass: "bg-indigo-50 text-indigo-500",
        footerIcon: IoLockClosedOutline,
        footerIconClass: "text-emerald-500",
        footerText: "دفع آمن معتمد ومفوتر ضريبياً",
      },
    ],
    [allActiveOrders.length, completedNewCount, orders, pendingOffersCount],
  );

  const handleAcceptOffer = (offerId) => {
    setAcceptedOfferIds((prev) =>
      prev.includes(offerId) ? prev : [...prev, offerId],
    );
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F4F7FA] py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {!log && (
          <div className="bg-amber-50 border border-amber-200/80 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-900">
            <span className="inline-flex items-center gap-2 font-medium">
              <IoAlertCircleOutline
                size={18}
                className="text-amber-600 shrink-0"
              />
              أنت تستعرض لوحة التحكم كزائر. سجّل دخولك لمزامنة بياناتك وطلباتك
              الشخصية.
            </span>
            <Link
              to="/login"
              className="font-bold text-[#006B96] hover:underline shrink-0"
            >
              تسجيل الدخول الآن
            </Link>
          </div>
        )}

        <section className="relative overflow-hidden rounded-3xl bg-linear-to-l from-[#004E71] via-[#0073A1] to-[#0090C4] p-6 sm:p-8 text-white shadow-sm">
          <div className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 right-1/3 w-64 h-64 rounded-full bg-sky-300/10 blur-2xl" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-medium text-sky-50 border border-white/15">
                <span
                  className={`w-2 h-2 rounded-full ${
                    log ? "bg-emerald-400" : "bg-amber-300"
                  }`}
                />
                <span>
                  {log
                    ? `حساب عميل موثق • ${userLocation}`
                    : "وضع المعاينة • سجّل دخولك لحسابك"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                مرحباً بك، {displayName} 👋
              </h1>

              <p className="text-sm sm:text-[15px] text-sky-100 leading-relaxed max-w-2xl">
                لديك{" "}
                <span className="font-bold text-white">
                  {allActiveOrders.length} طلبات نشطة
                </span>{" "}
                و{" "}
                <span className="font-bold text-white">
                  {pendingOffersCount} عروض أسعار جديدة
                </span>{" "}
                تنتظر مراجعتك اليوم. فنيونا المعتمدون جاهزون لخدمتك فوراً.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/new-order"
                className="inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <IoAddCircleOutline size={20} />
                <span>طلب خدمة صيانة جديدة</span>
              </Link>

              <Link
                to="/orders"
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm px-4 py-3 rounded-xl border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <IoTimeOutline size={18} />
                <span>سجل المعاملات</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            const FooterIcon = stat.footerIcon;
            const BadgeIcon = stat.badgeIcon;

            return (
              <div
                key={stat.id}
                className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBoxClass}`}
                  >
                    <Icon size={22} />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${stat.badgeClass}`}
                  >
                    {stat.dotClass && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${stat.dotClass}`}
                      />
                    )}
                    {BadgeIcon && <BadgeIcon size={12} />}
                    {stat.badge}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {stat.value}
                    </span>
                    {stat.unit && (
                      <span className="text-xs font-semibold text-slate-500">
                        {stat.unit}
                      </span>
                    )}
                    {stat.subValue && (
                      <span className="text-xs font-bold text-emerald-600">
                        {stat.subValue}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-700 mt-1">
                    {stat.label}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                  <FooterIcon
                    size={15}
                    className={`shrink-0 ${stat.footerIconClass}`}
                  />
                  <span className="truncate">{stat.footerText}</span>
                </div>
              </div>
            );
          })}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200/70 p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                    <h2 className="text-lg font-extrabold text-slate-900">
                      أحدث الطلبات النشطة
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    متابعة دقيقة لمراحل الإنجاز ومواعيد زيارات الفنيين
                  </p>
                </div>

                <Link
                  to="/orders"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#006B96] hover:text-[#004E71] transition-colors"
                >
                  <span>عرض كافة الطلبات</span>
                  <IoArrowBack size={15} />
                </Link>
              </div>

              <div className="space-y-3.5">
                {allActiveOrders.slice(0, 5).map((order) => {
                  const Icon = order.icon;
                  return (
                    <div
                      key={order.id}
                      className="rounded-2xl bg-[#F8FAFC] border border-slate-100 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-200 transition-colors"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${order.iconBoxClass}`}
                        >
                          <Icon size={24} />
                        </div>

                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm sm:text-[15px] font-bold text-slate-900">
                              {order.title}
                            </h3>
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${order.statusClass}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${order.statusDot}`}
                              />
                              {order.status}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                            <span># رقم الطلب: {order.id}</span>
                            <span className="inline-flex items-center gap-1">
                              <IoTimeOutline size={14} />
                              {order.time}
                            </span>
                            {order.urgent && (
                              <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                                <IoFlashOutline size={14} />
                                {order.urgent}
                              </span>
                            )}
                            {order.technician && (
                              <span className="inline-flex items-center gap-1">
                                <IoPersonOutline size={14} />
                                {order.technician}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 md:justify-end">
                        {order.actions.map((action) =>
                          action.to ? (
                            <Link
                              key={action.label}
                              to={action.to}
                              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${buttonVariants[action.variant]}`}
                            >
                              {action.label}
                            </Link>
                          ) : (
                            <button
                              key={action.label}
                              type="button"
                              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${buttonVariants[action.variant]}`}
                            >
                              {action.label}
                            </button>
                          ),
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
            <section className="bg-white rounded-2xl border border-slate-200/70 p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                    <h2 className="text-lg font-extrabold text-slate-900">
                      عروض الحرفيين المقترحة والجديدة
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    عروض بأسعار تنافسية بانتظار موافقتك لبدء العمل
                  </p>
                </div>

                <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
                  تحديث تلقائي لحظي
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {INITIAL_OFFERS.map((offer) => {
                  const isAccepted = acceptedOfferIds.includes(offer.id);
                  return (
                    <div
                      key={offer.id}
                      className="rounded-2xl bg-[#F8FAFC] border border-slate-100 p-4 flex flex-col justify-between gap-4 hover:border-slate-200 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="relative shrink-0">
                              <img
                                src={offer.avatar}
                                alt={offer.name}
                                className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                              />
                              <IoCheckmarkCircle
                                size={16}
                                className="absolute -bottom-1 -left-1 text-emerald-500 bg-white rounded-full"
                              />
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h3 className="text-sm font-bold text-slate-900 truncate">
                                  {offer.name}
                                </h3>
                                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">
                                  موثق
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                                {offer.role}
                              </p>
                            </div>
                          </div>

                          <div className="text-left shrink-0">
                            <span className="text-xl font-extrabold text-[#006B96]">
                              {offer.price}
                            </span>{" "}
                            <span className="text-xs font-semibold text-slate-500">
                              ر.س
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
                          <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg">
                            <IoStar size={12} />
                            {offer.rating} ({offer.reviews})
                          </span>

                          <span className="inline-flex items-center gap-1 bg-white text-slate-600 border border-slate-200/70 px-2 py-1 rounded-lg">
                            <IoNavigateOutline
                              size={12}
                              className="text-sky-500"
                            />
                            {offer.distance}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg ${offer.availabilityClass}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${offer.availabilityDot}`}
                            />
                            {offer.availability}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          &quot;مرحباً {firstName}، {offer.message}&quot;
                        </p>

                        <p className="text-xs font-semibold text-[#006B96]">
                          {offer.orderRef}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => handleAcceptOffer(offer.id)}
                          disabled={isAccepted}
                          className={`flex-1 text-xs font-bold py-2.5 rounded-xl transition-colors ${
                            isAccepted
                              ? "bg-emerald-600 text-white cursor-default"
                              : "bg-[#F97316] hover:bg-[#EA580C] text-white cursor-pointer"
                          }`}
                        >
                          {isAccepted ? "تم قبول العرض ✓" : "قبول العرض"}
                        </button>

                        <button
                          type="button"
                          className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                        >
                          <IoChatbubbleEllipsesOutline size={15} />
                          <span>محادثة</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <section className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  إجراءات سريعة
                </h2>
                <IoFlashOutline size={18} className="text-[#006B96]" />
              </div>

              <div className="space-y-3">
                {QUICK_ACTIONS.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <>
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBoxClass}`}
                        >
                          <Icon size={20} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-800 truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <IoChevronBack
                        size={16}
                        className="text-slate-400 shrink-0"
                      />
                    </>
                  );

                  return item.to ? (
                    <Link
                      key={item.id}
                      to={item.to}
                      className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F4F7FA] hover:bg-slate-100 transition-colors text-right"
                    >
                      {content}
                    </Link>
                  ) : (
                    <button
                      key={item.id}
                      type="button"
                      className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F4F7FA] hover:bg-slate-100 transition-colors text-right cursor-pointer"
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl bg-[#FFFBEB] border border-amber-200/80 p-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <IoShieldCheckmarkOutline size={24} />
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-base font-extrabold text-amber-900">
                    الضمان الذهبي لمهارتي 🛡️
                  </h2>
                  <p className="text-xs text-amber-900/80 leading-relaxed">
                    كل خدمة صيانة محجوزة عبر مهارتي مؤمنة بنسبة 100%. نضمن إعادة
                    الخدمة مجاناً أو استرداد أموالك خلال 30 يوماً من انتهاء
                    العمل.
                  </p>
                </div>
              </div>

              <div className="border-t border-amber-200/80 mt-4 pt-3 flex items-center justify-between gap-2 text-xs">
                <span className="text-amber-900/75 font-medium">
                  تأمين ضد الأضرار حتى 10,000 ر.س
                </span>
                <button
                  type="button"
                  className="font-bold text-amber-800 hover:underline cursor-pointer shrink-0"
                >
                  الشروط والأحكام
                </button>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-1.5">
                  <IoBulbOutline size={18} className="text-[#006B96]" />
                  <h2 className="text-base font-extrabold text-slate-900">
                    إرشادات الصيانة المنزلية
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#006B96]">
                  نصيحة الأسبوع
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=340&fit=crop"
                  alt="تنظيف فلتر التكييف"
                  className="w-full h-40 object-cover"
                />
              </div>

              <h3 className="text-sm font-bold text-slate-900 mt-3.5">
                تنظيف فلتر التكييف شهرياً يوفر حتى 18% كهرباء
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mt-1.5">
                تراكم الغبار يقلل من كفاءة التبريد ويزيد من استهلاك الطاقة ويهدد
                سلامة الكمبروسر.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
