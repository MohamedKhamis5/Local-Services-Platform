import { base } from "../../../services/api";
import { useState, useEffect, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import OrdersHeaderStats from "./OrdersHeaderStats";
import OrdersFilterBar from "./OrdersFilterBar";
import OrderCard from "./OrderCard";
import OrderOffersModal from "./OrderOffersModal";
import OrdersGuaranteePagination from "./OrdersGuaranteePagination";

const ITEMS_PER_PAGE = 4;

const MyOrdersMain = ({ log }) => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedOrderForOffers, setSelectedOrderForOffers] = useState(null);
  const [acceptingOfferId, setAcceptingOfferId] = useState(null);

  const fetchMyOrders = useCallback(async () => {
    if (!log) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(base + "/api/orders/my", {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [log]);

  useEffect(() => {
    fetchMyOrders();
  }, [fetchMyOrders]);

  const counts = useMemo(() => {
    return {
      all: orders.length,
      open: orders.filter((o) => (o.status || "open") === "open").length,
      scheduled: orders.filter((o) => o.status === "scheduled").length,
      in_progress: orders.filter((o) => o.status === "in_progress").length,
      completed: orders.filter((o) => o.status === "completed").length,
      cancelled: orders.filter((o) => o.status === "cancelled").length,
    };
  }, [orders]);

  const stats = useMemo(() => {
    const pendingOffersCount = orders
      .filter((o) => (o.status || "open") === "open")
      .reduce((sum, o) => sum + (o.offersCount || 0), 0);

    const nextScheduled = orders.find((o) => o.status === "scheduled");

    return {
      pendingOffersCount,
      inProgressCount: counts.in_progress,
      nextScheduledLabel: nextScheduled
        ? nextScheduled.time.split("(")[0].trim()
        : "لا يوجد موعد",
      activeWarrantiesCount: counts.completed,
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
        const code = `mh-${String(o._id).slice(-4).toLowerCase()}`;
        return (
          o.title?.toLowerCase().includes(q) ||
          o.location?.toLowerCase().includes(q) ||
          code.includes(q)
        );
      });
    }

    if (sortBy === "oldest") {
      list.reverse();
    } else if (sortBy === "budget_high") {
      list.sort((a, b) => (Number(b.budget) || 0) - (Number(a.budget) || 0));
    }

    return list;
  }, [orders, activeTab, searchQuery, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / ITEMS_PER_PAGE)
  );
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // توجيه العميل لصفحة تأكيد الحجز والدفع لتسجيل الموعد وطريقة الدفع
  const handleAcceptOffer = async (offerId) => {
    if (selectedOrderForOffers?._id) {
      setSelectedOrderForOffers(null);
      navigate(`/checkout/${selectedOrderForOffers._id}/${offerId}`);
      return;
    }

    setAcceptingOfferId(offerId);
    try {
      const res = await fetch(
        `${base}/api/offers/${offerId}/accept`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );
      if (res.ok) {
        await fetchMyOrders();
        setSelectedOrderForOffers(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAcceptingOfferId(null);
    }
  };

  const handleCancelOrder = async (orderId) => {
    const booking = orders.find(o=>o._id===orderId)?.bookingId;
    if(booking) return navigate("/booking/"+booking);
    try {
      const res = await fetch(
        `${base}/api/orders/${orderId}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );
      if (res.ok) {
        await fetchMyOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRateOrder = async (orderId) => {
    const rating = Number(window.prompt("تقييم الخدمة من 1 إلى 5"));
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return;
    try {
      const res = await fetch(
        `${base}/api/orders/${orderId}/rate`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rating, reviewComment: window.prompt("تعليق اختياري") || "",
          }),
          credentials: "include",
        }
      );
      if (res.ok) {
        await fetchMyOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] pt-8 pb-14">
      <div className="w-[92%] mx-auto">
        <OrdersHeaderStats
          stats={stats}
          totalOrders={orders.length}
          onToggleFilters={() =>
            setViewMode((v) => (v === "grid" ? "list" : "grid"))
          }
        />

        <OrdersFilterBar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          counts={counts}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />

        {loading ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center text-sm text-slate-400">
            جاري تحميل طلبات الصيانة الخاصة بك...
          </div>
        ) : paginatedOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center space-y-3">
            <p className="text-base font-extrabold text-slate-800">
              لا توجد طلبات مطابقة للبحث أو التصنيف الحالي
            </p>
            <p className="text-xs text-slate-400">
              يمكنك إنشاء طلب صيانة جديد الآن أو تغيير فلتر العرض.
            </p>
            <Link
              to="/create-request"
              className="inline-block mt-2 px-6 py-2.5 rounded-xl bg-[#ff6b00] hover:bg-[#e55f00] text-white text-xs font-extrabold transition"
            >
              + تقديم طلب صيانة جديد
            </Link>
          </div>
        ) : (
          <div
            className={`grid gap-5 ${
              viewMode === "grid" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {paginatedOrders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                onOpenOffers={(ord) => setSelectedOrderForOffers(ord)}
                onCancelOrder={handleCancelOrder}
                onRateOrder={handleRateOrder}
              />
            ))}
          </div>
        )}

        <OrdersGuaranteePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showingFrom={
            filteredOrders.length === 0
              ? 0
              : (currentPage - 1) * ITEMS_PER_PAGE + 1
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
    </div>
  );
};

export default MyOrdersMain;