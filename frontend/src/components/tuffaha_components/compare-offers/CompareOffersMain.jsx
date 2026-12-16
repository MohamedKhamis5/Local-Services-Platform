import { base } from "../../../services/api";
import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import CompareHeaderBanner from "./CompareHeaderBanner";
import CompareOfferCards from "./CompareOfferCards";
import CompareTableSection from "./CompareTableSection";

const CompareOffersMain = ({ log }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const fetchOrderOffers = useCallback(async () => {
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
        if (data.order) {
          const activeOffers = (data.offers || []).filter(
            (o) => o.status !== "rejected"
          );
          setOrder({ ...data.order, offers: activeOffers });
        } else {
          setOrder(null);
        }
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
    fetchOrderOffers();
  }, [fetchOrderOffers]);

  const handleSelectOffer = (offer) => {
    navigate(`/checkout/${order._id}/${offer._id}`);
  };

  if (loading) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm text-slate-400"
      >
        جاري تجهيز جدول مقارنة العروض...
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
          الطلب غير موجود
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

  const offers = order.offers || [];
  const displayedOffers = showAll ? offers : offers.slice(0, 3);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] pt-7 pb-14">
      <div className="w-[92%] mx-auto">
        <CompareHeaderBanner
          order={order}
          totalOffers={offers.length}
          showAll={showAll}
          setShowAll={setShowAll}
        />

        {offers.length === 0 ? (
          <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center space-y-3">
            <p className="text-base font-extrabold text-slate-800">
              لا توجد عروض للمقارنة حتى الآن
            </p>
            <p className="text-xs text-slate-400">
              فور تقديم الحرفيين عروضهم على طلبك ستتمكن من مقارنتها هنا.
            </p>
            <Link
              to={`/orders/${order._id}`}
              className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-[#025988] text-white text-xs font-bold"
            >
              العودة لتفاصيل الطلب
            </Link>
          </div>
        ) : (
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
        )}
      </div>
    </div>
  );
};

export default CompareOffersMain;