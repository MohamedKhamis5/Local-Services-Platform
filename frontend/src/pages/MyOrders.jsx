import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  IoAddCircleOutline,
  IoAlertCircleOutline,
  IoArrowBack,
  IoBuildOutline,
  IoCalendarOutline,
  IoCallOutline,
  IoCameraOutline,
  IoChatbubbleEllipsesOutline,
  IoCheckmarkCircleOutline,
  IoCheckmarkDoneOutline,
  IoChevronBack,
  IoChevronForward,
  IoCreateOutline,
  IoDocumentTextOutline,
  IoFlameOutline,
  IoFlashOutline,
  IoGridOutline,
  IoHourglassOutline,
  IoListOutline,
  IoLocationOutline,
  IoNavigateOutline,
  IoOptionsOutline,
  IoReceiptOutline,
  IoRefreshOutline,
  IoSearchOutline,
  IoShieldCheckmarkOutline,
  IoStar,
  IoTimeOutline,
} from "react-icons/io5";

const DEFAULT_ORDERS = [
];

const STATUS_ICONS = {
  open: { status: IoFlashOutline, time: IoTimeOutline },
  assigned: { status: IoBuildOutline, time: IoCalendarOutline },
  in_progress: { status: IoHourglassOutline, time: IoTimeOutline },
  completed: { status: IoCheckmarkCircleOutline, time: IoCheckmarkDoneOutline },
  cancelled: { status: IoAlertCircleOutline, time: IoTimeOutline },
};

const ITEMS_PER_PAGE = 4;

export default function MyOrders({ log, user, orders = [] }) {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [page, setPage] = useState(1);

  const fullname = [user?.fname, user?.lname].filter(Boolean).join(" ");

  const allOrders = useMemo(() => [...orders, ...DEFAULT_ORDERS], [orders]);

  const summaryStats = useMemo(() => {
    const totalOffers = allOrders
      .filter((o) => o.status === "open")
      .reduce((sum, o) => sum + (o.offersCount || 0), 0);
    const inProgressCount = allOrders.filter(
      (o) => o.status === "in_progress",
    ).length;
    const assignedOrder = allOrders.find((o) => o.status === "assigned");
    const completedCount = allOrders.filter(
      (o) => o.status === "completed",
    ).length;

    return [
      {
        id: "offers",
        label: "عروض تنتظر الرد",
        value: `${totalOffers} عروض`,
        valueClass: "text-[#F97316]",
        icon: IoFlameOutline,
        iconBoxClass: "bg-orange-100/80 text-[#F97316]",
      },
      {
        id: "onway",
        label: "فني في الطريق",
        value: `${inProgressCount} مباشر`,
        valueClass: "text-[#006B96]",
        icon: IoNavigateOutline,
        iconBoxClass: "bg-sky-100/80 text-[#006B96]",
      },
      {
        id: "scheduled",
        label: "موعد مجدول قادم",
        value: assignedOrder?.metaTime || "لا يوجد موعد",
        valueClass: "text-amber-700",
        icon: IoCalendarOutline,
        iconBoxClass: "bg-amber-100/80 text-amber-600",
      },
      {
        id: "warranty",
        label: "الضمانات السارية",
        value: `${completedCount} خدمات`,
        valueClass: "text-slate-800",
        icon: IoShieldCheckmarkOutline,
        iconBoxClass: "bg-sky-100/70 text-[#006B96]",
      },
    ];
  }, [allOrders]);

  const filterTabs = useMemo(() => {
    const countBy = (status) =>
      allOrders.filter((o) => o.status === status).length;

    return [
      {
        id: "all",
        label: "جميع الطلبات",
        badge: String(allOrders.length),
        badgeClass: "bg-sky-100 text-[#006B96]",
      },
      {
        id: "open",
        label: "مفتوح ويستقبل عروض",
        badge: `${countBy("open")} نشطة`,
        badgeClass: "bg-orange-100 text-orange-600",
      },
      {
        id: "assigned",
        label: "تم الاتفاق وتحديد فني",
        badge: String(countBy("assigned")),
        badgeClass: "bg-slate-200/80 text-slate-600",
      },
      {
        id: "in_progress",
        label: "قيد التنفيذ والزيارة",
        badge: String(countBy("in_progress")),
        badgeClass: "bg-sky-100 text-[#006B96]",
      },
      {
        id: "completed",
        label: "مكتملة ومغلقة",
        badge: String(countBy("completed")),
        badgeClass: "bg-slate-200/80 text-slate-600",
      },
      {
        id: "cancelled",
        label: "ملغاة",
        badge: String(countBy("cancelled")),
        badgeClass: "bg-slate-200/80 text-slate-500",
      },
    ];
  }, [allOrders]);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allOrders
      .filter((order) => {
        const matchesTab = activeTab === "all" || order.status === activeTab;
        if (!matchesTab) return false;
        if (!q) return true;
        return (
          order.id.toLowerCase().includes(q) ||
          order.title.toLowerCase().includes(q) ||
          order.category.toLowerCase().includes(q) ||
          (order.location && order.location.toLowerCase().includes(q))
        );
      })
      .sort((a, b) =>
        sortBy === "newest"
          ? (b.createdAt || 0) - (a.createdAt || 0)
          : (a.createdAt || 0) - (b.createdAt || 0),
      );
  }, [allOrders, activeTab, search, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ITEMS_PER_PAGE),
  );
  const currentPage = Math.min(page, totalPages);
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredOrders.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredOrders, currentPage]);

  const startItem =
    filteredOrders.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, filteredOrders.length);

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
              سجّل دخولك لمتابعة طلباتك المرتبطة بحسابك وتلقي التحديثات اللحظية.
            </span>
            <Link
              to="/login"
              className="font-bold text-[#006B96] hover:underline shrink-0"
            >
              تسجيل الدخول
            </Link>
          </div>
        )}

        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <nav
              aria-label="مسار التنقل"
              className="flex items-center gap-1.5 text-xs text-slate-500"
            >
              <Link to="/" className="hover:text-[#006B96] transition-colors">
                الرئيسية
              </Link>
              <IoChevronBack size={12} className="text-slate-400" />
              <span className="font-bold text-[#006B96]">
                طلبات الصيانة الخاصة بي
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                طلبات الصيانة الخاصة بي
              </h1>
              <span className="text-xs font-bold bg-[#E6F2FA] text-[#006B96] px-3 py-1 rounded-full">
                {allOrders.length} طلبات
              </span>
            </div>

            <p className="text-sm text-slate-500">
              {log && fullname ? `أهلاً ${fullname}، ` : ""}
              تابع حالة عروض الأسعار، وتواصل مع الفنيين المعتمدين وجدول زياراتك
              بكل سهولة.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setViewMode((m) => (m === "grid" ? "list" : "grid"))
              }
              className="inline-flex items-center gap-2 bg-[#E9EEF5] hover:bg-slate-200/80 text-slate-700 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              <IoOptionsOutline size={17} />
              <span>تخصيص العرض</span>
            </button>

            <Link
              to="/new-order"
              className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-xs transition-colors"
            >
              <IoAddCircleOutline size={19} />
              <span>طلب صيانة جديد +</span>
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summaryStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="bg-white rounded-2xl border border-slate-200/70 px-5 py-4 shadow-xs flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <p
                    className={`text-xl font-extrabold mt-1 truncate ${stat.valueClass}`}
                  >
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${stat.iconBoxClass}`}
                >
                  <Icon size={21} />
                </div>
              </div>
            );
          })}
        </section>

        <section className="bg-[#EEF3F8] rounded-2xl p-1.5 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-white text-[#006B96] font-extrabold shadow-xs"
                      : "text-slate-600 font-semibold hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${tab.badgeClass}`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="البحث برقم الطلب، الخدمة، أو الحي..."
              className="w-full bg-white border border-slate-200/80 rounded-xl py-2.5 pr-4 pl-10 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#0095CE] focus:ring-2 focus:ring-[#0095CE]/15 transition-all"
            />
            <IoSearchOutline
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2.5">
            <div className="inline-flex items-center gap-2 bg-[#EEF3F8] border border-slate-200/70 rounded-xl px-3 py-2 text-xs text-slate-600">
              <span className="text-slate-400">الترتيب:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                aria-label="ترتيب الطلبات"
                className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="newest">الأحدث أولاً</option>
                <option value="oldest">الأقدم أولاً</option>
              </select>
            </div>

            <div className="inline-flex items-center bg-[#EEF3F8] border border-slate-200/70 rounded-xl p-1">
              <button
                type="button"
                aria-label="عرض شبكي"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-[#006B96] shadow-xs"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <IoGridOutline size={18} />
              </button>
              <button
                type="button"
                aria-label="عرض قائمة"
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-white text-[#006B96] shadow-xs"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <IoListOutline size={18} />
              </button>
            </div>
          </div>
        </section>

        {paginatedOrders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/70 p-10 text-center space-y-2">
            <p className="text-base font-bold text-slate-800">
              لا توجد طلبات مطابقة حالياً
            </p>
            <p className="text-xs text-slate-500">
              جرّب تغيير الفلتر أو البحث بكلمة أخرى.
            </p>
          </div>
        ) : (
          <section
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 lg:grid-cols-2 gap-5"
                : "flex flex-col gap-4"
            }
          >
            {paginatedOrders.map((order) => {
              const iconPair = STATUS_ICONS[order.status] || STATUS_ICONS.open;
              const StatusIcon = iconPair.status;
              const TimeIcon = iconPair.time;

              return (
                <article
                  key={order.id}
                  className="bg-white rounded-2xl border border-slate-200/75 shadow-xs hover:shadow-md transition-shadow p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                          order.statusBadgeClass ||
                          "bg-orange-50 text-orange-600 border border-orange-200/70"
                        }`}
                      >
                        <StatusIcon size={14} />
                        {order.statusLabel}
                      </span>

                      {order.liveNote ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600">
                          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                          {order.liveNote}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-medium">
                          <TimeIcon size={14} />
                          {order.metaTime}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="bg-[#E9F5FC] text-[#006B96] font-bold px-2.5 py-0.5 rounded-md">
                        {order.category}
                      </span>
                      <span className="text-slate-400 font-semibold" dir="ltr">
                        #{order.id}
                      </span>
                      {order.urgent && (
                        <span className="bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-md">
                          {order.urgent}
                        </span>
                      )}
                    </div>

                    <h2 className="text-base sm:text-[17px] font-extrabold text-slate-900 leading-snug">
                      {order.title}
                    </h2>

                    {order.status === "open" && (
                      <>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                          {order.location && (
                            <span className="inline-flex items-center gap-1">
                              <IoLocationOutline
                                size={15}
                                className="text-[#0095CE] shrink-0"
                              />
                              {order.location}
                            </span>
                          )}
                          {order.attachments && (
                            <span className="inline-flex items-center gap-1">
                              <IoCameraOutline
                                size={15}
                                className="text-amber-500 shrink-0"
                              />
                              {order.attachments}
                            </span>
                          )}
                        </div>

                        <div className="bg-[#F4F7FA] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {order.offerAvatars?.length > 0 && (
                              <div className="flex items-center -space-x-2 space-x-reverse">
                                {order.offerAvatars.map((src, idx) => (
                                  <img
                                    key={idx}
                                    src={src}
                                    alt="فني"
                                    className="w-8 h-8 rounded-full object-cover border-2 border-white"
                                  />
                                ))}
                              </div>
                            )}
                            <div>
                              <p className="text-xs font-extrabold text-slate-800">
                                {order.offersCount > 0
                                  ? `${order.offersCount} عروض أسعار متوفرة`
                                  : "بانتظار عروض الفنيين المعتمدين"}
                              </p>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {order.priceRange}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs font-extrabold text-[#0095CE]">
                            {order.offersCount > 0
                              ? `متوسط السعر: ${order.averagePrice}`
                              : `الميزانية: ${order.averagePrice}`}
                          </span>
                        </div>
                      </>
                    )}

                    {order.status === "assigned" && order.technician && (
                      <>
                        <div className="bg-[#F4F7FA] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={order.technician.avatar}
                              alt={order.technician.name}
                              className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <p className="text-sm font-extrabold text-slate-800 truncate">
                                  {order.technician.name}
                                </p>
                                {order.technician.verified && (
                                  <span className="text-[10px] font-bold bg-[#E6F2FA] text-[#006B96] px-2 py-0.5 rounded-full">
                                    موثق
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                                <IoStar size={12} className="text-amber-500" />
                                <strong className="text-slate-700">
                                  {order.technician.rating}
                                </strong>
                                <span>({order.technician.reviews})</span>
                              </p>
                            </div>
                          </div>

                          <div className="text-left shrink-0">
                            <p className="text-[11px] text-slate-400">
                              المبلغ المتفق عليه
                            </p>
                            <p className="text-base font-extrabold text-[#006B96]">
                              {order.technician.agreedPrice}
                            </p>
                          </div>
                        </div>

                        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                          <IoLocationOutline
                            size={15}
                            className="text-[#006B96] shrink-0"
                          />
                          {order.location}
                        </p>
                      </>
                    )}

                    {order.status === "in_progress" && order.technician && (
                      <>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500 font-medium">
                              {order.stageLabel}
                            </span>
                            <span className="font-extrabold text-[#006B96]">
                              {order.progress}%
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#0095CE] transition-all"
                              style={{ width: `${order.progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="bg-[#F4F7FA] rounded-xl p-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-10 h-10 rounded-full bg-[#DFF0FA] text-[#006B96] text-xs font-extrabold flex items-center justify-center shrink-0">
                              {order.technician.initials}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-extrabold text-slate-800 truncate">
                                {order.technician.name}
                              </p>
                              <p className="text-[11px] text-slate-500 mt-0.5">
                                {order.technician.startedAgo}
                              </p>
                            </div>
                          </div>

                          <span className="text-[11px] font-bold bg-[#E6F2FA] text-[#006B96] px-2.5 py-1 rounded-lg shrink-0">
                            {order.technician.badge}
                          </span>
                        </div>
                      </>
                    )}

                    {order.status === "completed" && (
                      <>
                        <div className="bg-[#F4F7FA] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <div className="flex items-center gap-0.5 text-amber-500">
                                {Array.from({ length: order.rating || 5 }).map(
                                  (_, idx) => (
                                    <IoStar key={idx} size={14} />
                                  ),
                                )}
                              </div>
                              <span className="text-xs font-extrabold text-slate-800">
                                تم تقييم الفني {order.rating || 5}/5
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500">
                              {order.reviewQuote}
                            </p>
                          </div>

                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#006B96] bg-[#E6F2FA] px-2.5 py-1 rounded-lg shrink-0">
                            <IoShieldCheckmarkOutline size={14} />
                            {order.warrantyText}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <span>
                            إجمالي الفاتورة المسددة:{" "}
                            <strong className="text-slate-800">
                              {order.totalPaid}
                            </strong>
                          </span>
                          <span>طريقة الدفع: {order.paymentMethod}</span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                    {order.status === "open" && (
                      <>
                        <Link
                          to={
                            order.offersCount > 0
                              ? `/orders/${order.id}/compare`
                              : `/orders/${order.id}`
                          }
                          state={{ order }}
                          className="inline-flex items-center gap-1.5 bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                        >
                          <span>
                            {order.offersCount > 0
                              ? `استعراض العروض (${order.offersCount})`
                              : "تفاصيل الطلب"}
                          </span>
                          <IoArrowBack size={14} />
                        </Link>

                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#006B96] transition-colors cursor-pointer"
                        >
                          <IoCreateOutline size={15} />
                          <span>تعديل الطلب</span>
                        </button>
                      </>
                    )}

                    {order.status === "assigned" && (
                      <>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 bg-[#E9F3FA] hover:bg-[#DCECF8] text-[#006B96] text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                        >
                          <IoChatbubbleEllipsesOutline size={15} />
                          <span>محادثة الفني</span>
                        </button>

                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 bg-[#006B96] hover:bg-[#00557A] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                        >
                          <IoCallOutline size={14} />
                          <span>تفاصيل الموعد والاتصال</span>
                        </button>
                      </>
                    )}

                    {order.status === "in_progress" && (
                      <>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 bg-[#006B96] hover:bg-[#00557A] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                        >
                          <IoNavigateOutline size={14} />
                          <span>متابعة الفني على الخريطة</span>
                        </button>

                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#006B96] transition-colors cursor-pointer"
                        >
                          <IoDocumentTextOutline size={15} />
                          <span>تقرير الزيارة</span>
                        </button>
                      </>
                    )}

                    {order.status === "completed" && (
                      <>
                        <Link
                          to="/new-order"
                          className="inline-flex items-center gap-1.5 bg-[#E9F3FA] hover:bg-[#DCECF8] text-[#006B96] text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                        >
                          <IoRefreshOutline size={15} />
                          <span>طلب الصيانة مرة أخرى</span>
                        </Link>

                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#006B96] transition-colors cursor-pointer"
                        >
                          <IoReceiptOutline size={15} />
                          <span>تحميل الفاتورة الضريبية</span>
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )}

        <section className="bg-[#EAF1F8] border border-[#D8E6F3] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#006B96] text-white flex items-center justify-center shrink-0 shadow-xs">
              <IoShieldCheckmarkOutline size={22} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                حماية وضمان مهارتي لكل طلب
              </h2>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                جميع الحرفيين يخضعون للتحقق الأمني، مع ضمان إصلاح مجاني لمدة تصل
                إلى 30 يوماً على كافة الخدمات المنفذة.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#006B96] hover:text-[#004E71] transition-colors cursor-pointer shrink-0 self-start sm:self-center"
          >
            <span>شروط وسياسة الضمان</span>
            <IoArrowBack size={15} />
          </button>
        </section>

        <section className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500">
            عرض{" "}
            <strong className="text-slate-700">
              {startItem} - {endItem}
            </strong>{" "}
            من إجمالي{" "}
            <strong className="text-slate-700">{filteredOrders.length}</strong>{" "}
            طلبات صيانة
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="السابق"
              className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-slate-500 hover:text-[#006B96] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
            >
              <IoChevronForward size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`w-9 h-9 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                  currentPage === num
                    ? "bg-[#006B96] text-white shadow-xs"
                    : "bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label="التالي"
              className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-slate-500 hover:text-[#006B96] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
            >
              <IoChevronBack size={16} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
