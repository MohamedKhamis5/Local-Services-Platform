import { base } from "../../../services/api";
import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { LuCircleCheck } from "react-icons/lu";
import CheckoutStepper from "./CheckoutStepper";
import CheckoutFormColumn from "./CheckoutFormColumn";
import CheckoutSummarySidebar from "./CheckoutSummarySidebar";

const paymentLabels = {
  mada: "بطاقة مدى البنكية",
  card: "بطاقة ائتمانية",
  wallet: "محفظة رقمية",
  cash: "الدفع عند إتمام العمل",
};

const CheckoutMain = ({ log }) => {
  const { orderId, offerId } = useParams();

  const [order, setOrder] = useState(null);
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);

  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [notes, setNotes] = useState("");
  const [location, setLocation] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchBookingData = useCallback(async () => {
    if (!log) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(`${base}/api/orders/${orderId}`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        const foundOrder = data.order;
        if (foundOrder) {
          setOrder(foundOrder);
          setLocation(foundOrder.location || "");
          setVisitTime(foundOrder.time || "اليوم مساءً");
          setVisitDate(
            foundOrder.date
              ? new Date(foundOrder.date).toISOString().split("T")[0]
              : new Date().toISOString().split("T")[0]
          );

          const foundOffer = (data.offers || []).find(
            (o) => String(o._id) === String(offerId)
          );
          setOffer(foundOffer?.status === "pending" ? foundOffer : null);
          if(foundOffer?.time) setVisitTime(foundOffer.time);
          if(foundOffer?.date) setVisitDate(foundOffer.date.slice(0,10));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [orderId, offerId, log]);

  useEffect(() => {
    fetchBookingData();
  }, [fetchBookingData]);

  const handleConfirmBooking = async () => {
    if (!offer) return;
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch(
        `${base}/api/offers/${offer._id}/accept`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentMethod: paymentLabels[paymentMethod],
            visitDate,
            visitTime,
            notes,
            location,
          }),
          credentials: "include",
        }
      );

      const data = await res.json();
      if (res.ok) {
        setConfirmed(data._id);
      } else {
        setErrorMsg(data.message || "تعذر تأكيد الحجز، حاول مرة أخرى.");
      }
    } catch (err) {
      setErrorMsg("تعذر الاتصال بالسيرفر.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm text-slate-400"
      >
        جاري تحميل بيانات الحجز والدفع...
      </div>
    );
  }

  if (!order || !offer) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <h2 className="text-lg font-extrabold text-slate-800">
          بيانات العرض أو الطلب غير متوفرة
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

  if (confirmed) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#F8FAFC] pt-8 pb-14">
        <div className="w-[92%] mx-auto">
          <CheckoutStepper currentStep={3} />

          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-100 p-8 shadow-sm text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <LuCircleCheck className="text-3xl" />
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900">
              تم تأكيد الحجز وحجز الفني بنجاح!
            </h1>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              تم اعتماد عرض{" "}
              <strong className="text-slate-800">{offer.craftsmanName}</strong>{" "}
              بقيمة <strong className="text-[#025988]">{offer.price} ج.م</strong>
              . سيصلك الفني في الموعد المحدد مع تغطية الضمان الذهبي 30 يوماً.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <Link
                to={`/booking/${confirmed}`}
                className="px-6 py-3 rounded-xl bg-[#025988] hover:bg-[#0369a1] text-white text-xs sm:text-sm font-extrabold transition"
              >
                متابعة تفاصيل الطلب
              </Link>

              <Link
                to="/dashboard"
                className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                العودة للوحة التحكم
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] pt-7 pb-14">
      <div className="w-[92%] mx-auto">
        <CheckoutStepper currentStep={2} />

        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold">
            {errorMsg}
          </div>
        )}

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
    </div>
  );
};

export default CheckoutMain;