import { LuX, LuMapPin, LuClock } from "react-icons/lu";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";

const OrderOffersModal = ({
  order,
  onClose,
  onAcceptOffer,
  acceptingOfferId,
}) => {
  if (!order) return null;

  const offers = order.offers || [];

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-slate-100">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="text-right">
            <h3 className="text-lg font-extrabold text-slate-900">
              عروض الأسعار المقدمة على الطلب
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{order.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <LuX size={20} />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {offers.length === 0 ? (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-sm font-bold text-slate-700">
                لا توجد عروض مقدمة على هذا الطلب حتى الآن
              </p>
              <p className="text-xs text-slate-400 mt-1">
                سيتم إشعارك فور تقديم الفنيين في منطقتك لعروضهم.
              </p>
            </div>
          ) : (
            offers.map((offer) => (
              <div
                key={offer._id}
                className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 text-right">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <CgProfile size={28} className="text-[#025988]" />
                      <FaCheckCircle className="absolute -bottom-0.5 -right-0.5 text-sky-500 bg-white rounded-full text-[10px]" />
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">
                      {offer.craftsmanName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                      <FaStar className="text-amber-400" />
                      {offer.craftsmanRating}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    "{offer.message}"
                  </p>

                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <LuMapPin /> {offer.distance}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                      <LuClock /> {offer.availability}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <div className="text-lg font-extrabold text-[#025988]">
                    {offer.price} <span className="text-xs font-medium">ج.م</span>
                  </div>

                  <button
                    type="button"
                    disabled={acceptingOfferId === offer._id}
                    onClick={() => onAcceptOffer(offer._id)}
                    className="px-4 py-2 rounded-xl bg-[#ff6b00] hover:bg-[#e55f00] disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer transition"
                  >
                    {acceptingOfferId === offer._id
                      ? "جاري القبول..."
                      : "قبول العرض"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderOffersModal;