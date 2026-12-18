/*
 * المكون (Component): MyOrdersMain
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders
 * نقاط مهمة للشرح (Key Notes): hooks: useNavigate, useApi, useMemo, useState؛ API: /api/orders/my, /api/offers/${…}/accept, /api/orders/${…}/cancel, /api/orders/${…}/confirm-completion؛ مكونات: OrdersHeaderStats, OrdersFilterBar, OrderCard, OrderOffersModal, OrdersGuaranteePagination, ReviewFormModal؛ تفاعلات: onToggleFilters, onRetry, onOpenOffers, onCancelOrder.
 */
import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import OrdersHeaderStats from "./OrdersHeaderStats";
import OrdersFilterBar from "./OrdersFilterBar";
import OrderCard from "./OrderCard";
import OrderOffersModal from "./OrderOffersModal";
import OrdersGuaranteePagination from "./OrdersGuaranteePagination";
import ReviewFormModal from "../../khamis_components/shared/ReviewFormModal";
import OpenDisputeModal from "../../disputes/OpenDisputeModal";
import { ErrorState } from "../../common/States";
import { api, errorMessage } from "../../../lib/api";
import { useApi } from "../../../lib/useApi";
import { orderCode } from "../../../lib/orders";

const ITEMS_PER_PAGE = 4;

const MyOrdersMain = () => {
  const navigate = useNavigate();
  const { data, loading, error, reload } = useApi("/api/orders/my", "تعذر تحميل طلباتك");
  const orders = useMemo(() => data?.orders || [], [data]);

  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedOrderForOffers, setSelectedOrderForOffers] = useState(null);
  const [acceptingOfferId, setAcceptingOfferId] = useState(null);
  const [ratingOrder, setRatingOrder] = useState(null);
  const [reportingOrder, setReportingOrder] = useState(null);
  const [notice, setNotice] = useState("");

  const flash = (text) => {
    setNotice(text);
    setTimeout(() => setNotice(""), 4000);
  };

  const counts = useMemo(() => {
    return {
      all: orders.length,
      open: orders.filter((o) => (o.status || "open") === "open").length,
      scheduled: orders.filter((o) => o.status === "scheduled").length,
      in_progress: orders.filter((o) => o.status === "in_progress").length,
      completed: orders.filter((o) => o.status === "completed").length,
      cancelled: orders.filter((o) => o.status === "cancelled").length
    };
  }, [orders]);

  const stats = useMemo(() => {
    const pendingOffersCount = orders.
    filter((o) => (o.status || "open") === "open").
    reduce((sum, o) => sum + (o.offersCount || 0), 0);

    const nextScheduled = orders.find((o) => o.status === "scheduled");

    return {
      pendingOffersCount,
      inProgressCount: counts.in_progress,
      nextScheduledLabel: nextScheduled ?
      nextScheduled.time.split("(")[0].trim() :
      "لا يوجد موعد",
      activeWarrantiesCount: counts.completed
    };
  }, [orders, counts]);

  const filteredOrders = useMemo(() => {
    let list = [...orders];

    if (activeTab !== "all") {
      list = list.filter((o) => (o.status || "open") === activeTab);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((o) => {
        const code = orderCode(o._id).toLowerCase();
        return (
          o.title?.toLowerCase().includes(q) ||
          o.location?.toLowerCase().includes(q) ||
          code.includes(q));

      });
    }

    if (sortBy === "oldest") {
      list.reverse();
    } else if (sortBy === "budget_high") {
      list.sort((a, b) => (Number(b.budget) || 0) - (Number(a.budget) || 0));
    }

    return list;
  }, [orders, activeTab, searchQuery, sortBy]);


  const resetPage = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ITEMS_PER_PAGE)
  );
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );


  const handleAcceptOffer = async (offerId) => {
    if (selectedOrderForOffers?._id) {
      setSelectedOrderForOffers(null);
      navigate(`/checkout/${selectedOrderForOffers._id}/${offerId}`);
      return;
    }

    setAcceptingOfferId(offerId);
    const res = await api(`/api/offers/${offerId}/accept`, { method: "PATCH" });
    setAcceptingOfferId(null);
    if (res.ok) {
      reload();
      setSelectedOrderForOffers(null);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("متأكد إنك عايز تلغي الطلب؟")) return;
    const res = await api(`/api/orders/${orderId}/cancel`, { method: "PATCH" });
    if (res.ok) reload();else
    flash(errorMessage(res, "تعذر إلغاء الطلب"));
  };


  const handleReviewDone = (message) => {
    setRatingOrder(null);
    flash(message || "شكرًا لتقييمك!");
    reload();
  };


  const handleConfirm = async (order) => {
    if (!window.confirm(`تأكيد إن "${order.title}" اتنفذ بالكامل؟ هيتم تحويل المستحقات للفني.`)) return;
    const res = await api(`/api/orders/${order._id}/confirm-completion`, { method: "PATCH" });
    if (res.ok) {
      flash(res.data.message);
      reload();
      if (!order.rating) setRatingOrder(order);
    } else {
      flash(errorMessage(res, "تعذر تأكيد الإنهاء"));
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pt-8 pb-14">
      <div className="w-[92%] mx-auto">
        <OrdersHeaderStats
          stats={stats}
          totalOrders={orders.length}
          onToggleFilters={() =>
          setViewMode((v) => v === "grid" ? "list" : "grid")
          }
        />

        <OrdersFilterBar
          activeTab={activeTab}
          setActiveTab={resetPage(setActiveTab)}
          counts={counts}
          searchQuery={searchQuery}
          setSearchQuery={resetPage(setSearchQuery)}
          sortBy={sortBy}
          setSortBy={resetPage(setSortBy)}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />

        {notice &&
        <div className="mb-4 bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 text-sm font-semibold rounded-2xl px-4 py-3">
            {notice}
          </div>
        }

        {loading && !data ?
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-12 text-center text-sm text-slate-600 dark:text-slate-400">
            جاري تحميل طلبات الصيانة الخاصة بك...
          </div> :
        error ?
        <ErrorState message={error} onRetry={reload} /> :
        paginatedOrders.length === 0 ?
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
            <p className="text-base font-extrabold text-slate-800 dark:text-slate-200">
              لا توجد طلبات مطابقة للبحث أو التصنيف الحالي
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              يمكنك إنشاء طلب صيانة جديد الآن أو تغيير فلتر العرض.
            </p>
            <Link
            to="/create-request"
            className="inline-block mt-2 px-6 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-extrabold transition"
          >
              + تقديم طلب صيانة جديد
            </Link>
          </div> :

        <div
          className={`grid gap-5 ${
          viewMode === "grid" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`
          }
        >
            {paginatedOrders.map((order) =>
          <OrderCard
            key={order._id}
            order={order}
            onOpenOffers={(ord) => setSelectedOrderForOffers(ord)}
            onCancelOrder={handleCancelOrder}
            onRateOrder={setRatingOrder}
            onConfirm={handleConfirm}
            onReport={setReportingOrder}
          />
          )}
          </div>
        }

        <OrdersGuaranteePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showingFrom={
          filteredOrders.length === 0 ?
          0 :
          (currentPage - 1) * ITEMS_PER_PAGE + 1
          }
          showingTo={Math.min(
            currentPage * ITEMS_PER_PAGE,
            filteredOrders.length
          )}
          totalItems={filteredOrders.length}
        />
      </div>

      <OrderOffersModal
        order={selectedOrderForOffers}
        onClose={() => setSelectedOrderForOffers(null)}
        onAcceptOffer={handleAcceptOffer}
        acceptingOfferId={acceptingOfferId}
      />

      {ratingOrder &&
      <ReviewFormModal
        order={ratingOrder}
        onClose={() => setRatingOrder(null)}
        onDone={handleReviewDone}
      />
      }

      {reportingOrder &&
      <OpenDisputeModal
        order={reportingOrder}
        onClose={() => setReportingOrder(null)}
        onDone={(message) => {
          setReportingOrder(null);
          flash(message);
          reload();
        }}
      />
      }
    </div>);

};

export default MyOrdersMain;