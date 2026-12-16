import { base } from "../../../services/api";
import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import OrderDetailsHeader from "./OrderDetailsHeader";
import ProblemDetailsCard from "./ProblemDetailsCard";
import IncomingOffersSection from "./IncomingOffersSection";
import OrderDetailsSidebar from "./OrderDetailsSidebar";

const OrderDetailsMain = ({ log }) => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [canceling, setCanceling] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchOrderDetails = useCallback(async () => {
    if (!log) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(`${base}/api/orders/${id}`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setOrder(
          data.order ? { ...data.order, offers: data.offers || [] } : null
        );
      } else {
        setOrder(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [id, log]);

  useEffect(() => {
    fetchOrderDetails();
  }, [fetchOrderDetails]);

  const handleCancelOrder = async () => {
    if (!order) return;
    setCanceling(true);
    try {
      const res = await fetch(
        `${base}/api/orders/${order._id}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );
      if (res.ok) {
        await fetchOrderDetails();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCanceling(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm text-slate-400"
      >
        جاري تحميل تفاصيل الطلب وعروض الأسعار...
      </div>
    );
  }

  if (!order) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <h2 className="text-lg font-extrabold text-slate-800">
          الطلب غير موجود أو تم حذفه
        </h2>
        <Link
          to="/orders"
          className="px-5 py-2.5 rounded-xl bg-[#025988] text-white text-xs font-bold"
        >
          العودة إلى طلباتي
        </Link>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] pt-7 pb-14">
      <div className="w-[92%] mx-auto">
        <OrderDetailsHeader
          order={order}
          offersCount={order.offers?.length || 0}
          onShare={handleShare}
          copied={copied}
          onCancelOrder={handleCancelOrder}
          canceling={canceling}
          cancelling={canceling}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <ProblemDetailsCard order={order} />
            <IncomingOffersSection
              orderId={order._id}
              offers={order.offers || []}
              orderStatus={order.status || "open"}
              acceptedOfferId={order.acceptedOfferId}
            />
          </div>

          <div className="lg:col-span-4">
            <OrderDetailsSidebar
              order={order}
              offersCount={order.offers?.length || 0}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsMain;