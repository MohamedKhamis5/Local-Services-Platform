/*
 * المكون (Component): OrderDetailsMain
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders/:id
 * نقاط مهمة للشرح (Key Notes): hooks: useParams, useApi, useState؛ API: /api/orders/${…}, /api/orders/${…}/cancel, /api/orders/${…}/confirm-completion؛ مكونات: OrderDetailsHeader, ProblemDetailsCard, IncomingOffersSection, OrderDetailsSidebar, OrderLifecyclePanel, OpenDisputeModal؛ تفاعلات: onRetry, onShare, onCancelOrder, onConfirm.
 */
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import OrderDetailsHeader from "./OrderDetailsHeader";
import ProblemDetailsCard from "./ProblemDetailsCard";
import IncomingOffersSection from "./IncomingOffersSection";
import OrderDetailsSidebar from "./OrderDetailsSidebar";
import OrderLifecyclePanel from "./OrderLifecyclePanel";
import OpenDisputeModal from "../../disputes/OpenDisputeModal";
import { ErrorState } from "../../common/States";
import { api, errorMessage } from "../../../lib/api";
import { useApi } from "../../../lib/useApi";

const OrderDetailsMain = () => {
  const { id } = useParams();

  const { data, loading, error, status, reload } = useApi(`/api/orders/${id}`, "تعذر تحميل تفاصيل الطلب");
  const order = data?.order && { ...data.order, offers: data.offers || [] };
  const [canceling, setCanceling] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [notice, setNotice] = useState("");

  const handleCancelOrder = async () => {
    if (!order) return;
    setCanceling(true);
    const res = await api(`/api/orders/${order._id}/cancel`, { method: "PATCH" });
    setCanceling(false);
    if (res.ok) reload();else
    setNotice(errorMessage(res, "تعذر إلغاء الطلب"));
  };

  const handleConfirm = async () => {
    if (!window.confirm("تأكيد إن العمل اتنفذ بالكامل؟ هيتم تحويل المستحقات للفني.")) return;
    const res = await api(`/api/orders/${order._id}/confirm-completion`, { method: "PATCH" });
    setNotice(res.ok ? res.data.message : errorMessage(res, "تعذر تأكيد الإنهاء"));
    if (res.ok) reload();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading && !order) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex items-center justify-center text-sm text-slate-600 dark:text-slate-400"
      >
        جاري تحميل تفاصيل الطلب وعروض الأسعار...
      </div>);

  }


  if (error && status !== 404 && status !== 400) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 p-6">
        <ErrorState message={error} onRetry={reload} className="max-w-2xl mx-auto mt-10" />
      </div>);

  }

  if (!order) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200">
          الطلب غير موجود أو تم حذفه
        </h1>
        <Link
          to="/orders"
          className="px-5 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] text-white text-xs font-bold"
        >
          العودة إلى طلباتي
        </Link>
      </div>);

  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pt-7 pb-14">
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

        {notice &&
        <div className="mb-4 bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 text-sm font-semibold rounded-2xl px-4 py-3">
            {notice}
          </div>
        }

        <OrderLifecyclePanel
          order={order}
          onConfirm={handleConfirm}
          onReport={() => setReporting(true)}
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

      {reporting &&
      <OpenDisputeModal
        order={order}
        onClose={() => setReporting(false)}
        onDone={(message) => {
          setReporting(false);
          setNotice(message);
          reload();
        }}
      />
      }
    </div>);

};

export default OrderDetailsMain;