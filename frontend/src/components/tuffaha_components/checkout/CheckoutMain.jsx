/*
 * المكون (Component): CheckoutMain
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /checkout/:orderId/:offerId
 * نقاط مهمة للشرح (Key Notes): hooks: useParams, useState, useEffect؛ API: /api/orders/${…}, /api/offers/${…}/accept؛ مكونات: CheckoutStepper, CheckoutFormColumn, CheckoutSummarySidebar, ErrorState؛ تفاعلات: onRetry, onConfirmBooking.
 */
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { LuCircleCheck } from "react-icons/lu";
import CheckoutStepper from "./CheckoutStepper";
import CheckoutFormColumn from "./CheckoutFormColumn";
import CheckoutSummarySidebar from "./CheckoutSummarySidebar";
import { ErrorState } from "../../common/States";
import { api, errorMessage } from "../../../lib/api";

const CheckoutMain = () => {
  const { orderId, offerId } = useParams();

  const [order, setOrder] = useState(null);
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [notes, setNotes] = useState("");
  const [location, setLocation] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("meeza");

  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let stale = false;
    api(`/api/orders/${orderId}`).then((res) => {
      if (stale) return;
      const foundOrder = res.ok ? res.data.order : null;
      if (foundOrder) {
        setOrder(foundOrder);
        setLocation(foundOrder.location || "");
        setVisitTime(foundOrder.time || "اليوم مساءً");
        setVisitDate((foundOrder.date ? new Date(foundOrder.date) : new Date()).toISOString().split("T")[0]);
        setOffer((res.data.offers || []).find((o) => String(o._id) === String(offerId)) || null);
      } else if (res.status !== 404 && res.status !== 400) {
        setLoadError(errorMessage(res, "تعذر تحميل بيانات الحجز"));
      }
      setLoading(false);
    });
    return () => {
      stale = true;
    };
  }, [orderId, offerId, attempt]);

  const retry = () => {
    setLoadError("");
    setLoading(true);
    setAttempt((n) => n + 1);
  };

  const handleConfirmBooking = async () => {
    if (!offer) return;
    setSubmitting(true);
    setErrorMsg("");
    const res = await api(`/api/offers/${offer._id}/accept`, {
      method: "PATCH",

      body: { paymentType: paymentMethod, visitDate, visitTime, notes, location }
    });
    setSubmitting(false);
    if (res.ok) setConfirmed(true);else
    setErrorMsg(errorMessage(res, "تعذر تأكيد الحجز، حاول مرة أخرى."));
  };

  if (loading) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex items-center justify-center text-sm text-slate-600 dark:text-slate-400"
      >
        جاري تحميل بيانات الحجز والدفع...
      </div>);

  }

  if (loadError) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 p-6">
        <ErrorState message={loadError} onRetry={retry} className="max-w-2xl mx-auto mt-10" />
      </div>);

  }

  if (!order || !offer) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-200">
          بيانات العرض أو الطلب غير متوفرة
        </h1>
        <Link
          to="/orders"
          className="px-5 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] text-white text-xs font-bold"
        >
          العودة إلى طلباتي
        </Link>
      </div>);

  }

  if (confirmed) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pt-8 pb-14">
        <div className="w-[92%] mx-auto">
          <CheckoutStepper currentStep={3} />

          <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 shadow-sm text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <LuCircleCheck className="text-3xl" />
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              تم تأكيد الحجز وحجز الفني بنجاح!
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              تم اعتماد عرض{" "}
              <strong className="text-slate-800 dark:text-slate-200">{offer.craftsmanName}</strong>{" "}
              بقيمة <strong className="text-[#025988] dark:text-sky-400">{offer.price} ج.م</strong>
              . سيصلك الفني في الموعد المحدد مع تغطية الضمان الذهبي 30 يوماً.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <Link
                to={`/orders/${order._id}`}
                className="px-6 py-3 rounded-xl bg-[#025988] dark:bg-[#0077a8] hover:bg-[#0369a1] dark:hover:bg-[#0369a1] text-white text-xs sm:text-sm font-extrabold transition"
              >
                متابعة تفاصيل الطلب
              </Link>

              <Link
                to="/dashboard"
                className="px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-bold transition"
              >
                العودة للوحة التحكم
              </Link>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pt-7 pb-14">
      <div className="w-[92%] mx-auto">
        <h1 className="sr-only">تأكيد الحجز والدفع</h1>
        <CheckoutStepper currentStep={2} />

        {errorMsg &&
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs sm:text-sm font-bold">
            {errorMsg}
          </div>
        }

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <CheckoutFormColumn
              visitDate={visitDate}
              setVisitDate={setVisitDate}
              visitTime={visitTime}
              setVisitTime={setVisitTime}
              notes={notes}
              setNotes={setNotes}
              location={location}
              setLocation={setLocation}
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
            />
          </div>

          <div className="lg:col-span-4">
            <CheckoutSummarySidebar
              order={order}
              offer={offer}
              onConfirmBooking={handleConfirmBooking}
              submitting={submitting}
            />
          </div>
        </div>
      </div>
    </div>);

};

export default CheckoutMain;