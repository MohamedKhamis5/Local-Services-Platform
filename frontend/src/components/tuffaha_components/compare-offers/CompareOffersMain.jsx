/*
 * المكون (Component): CompareOffersMain
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders/:id/compare
 * نقاط مهمة للشرح (Key Notes): hooks: useParams, useNavigate, useState, useApi؛ API: /api/orders/${…}؛ مكونات: CompareHeaderBanner, CompareOfferCards, CompareTableSection, ErrorState؛ تفاعلات: onRetry, onSelectOffer.
 */
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import CompareHeaderBanner from "./CompareHeaderBanner";
import CompareOfferCards from "./CompareOfferCards";
import CompareTableSection from "./CompareTableSection";
import { ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";

const CompareOffersMain = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [showAll, setShowAll] = useState(false);
  const { data, loading, error, status, reload } = useApi(`/api/orders/${id}`, "تعذر تحميل العروض");
  const order = data?.order && {
    ...data.order,
    offers: (data.offers || []).filter((o) => o.status !== "rejected")
  };

  const handleSelectOffer = (offer) => {
    navigate(`/checkout/${order._id}/${offer._id}`);
  };

  if (loading) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 flex items-center justify-center text-sm text-slate-600 dark:text-slate-400"
      >
        جاري تجهيز جدول مقارنة العروض...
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
          الطلب غير موجود
        </h1>
        <Link
          to="/orders"
          className="px-5 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] text-white text-xs font-bold"
        >
          العودة إلى طلباتي
        </Link>
      </div>);

  }

  const offers = order.offers || [];
  const displayedOffers = showAll ? offers : offers.slice(0, 3);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 pt-7 pb-14">
      <div className="w-[92%] mx-auto">
        <CompareHeaderBanner
          order={order}
          totalOffers={offers.length}
          showAll={showAll}
          setShowAll={setShowAll}
        />

        {offers.length === 0 ?
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
            <p className="text-base font-extrabold text-slate-800 dark:text-slate-200">
              لا توجد عروض للمقارنة حتى الآن
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              فور تقديم الحرفيين عروضهم على طلبك ستتمكن من مقارنتها هنا.
            </p>
            <Link
            to={`/orders/${order._id}`}
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] text-white text-xs font-bold"
          >
              العودة لتفاصيل الطلب
            </Link>
          </div> :

        <>
            <CompareOfferCards
            offers={displayedOffers}
            onSelectOffer={handleSelectOffer}
          />
            <CompareTableSection
            offers={displayedOffers}
            onSelectOffer={handleSelectOffer}
          />
          </>
        }
      </div>
    </div>);

};

export default CompareOffersMain;