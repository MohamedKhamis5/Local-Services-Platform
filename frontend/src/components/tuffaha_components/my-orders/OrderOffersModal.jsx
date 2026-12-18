/*
 * المكون (Component): OrderOffersModal
 * الوصف (Purpose): يعرض نافذة مخصصة لمعالجة إدخال المستخدم وحفظه.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders
 * نقاط مهمة للشرح (Key Notes): props: OrderOffersModal(order,onClose,onAcceptOffer,acceptingOfferId)؛ تفاعلات: onClick.
 */
import { LuX, LuMapPin, LuClock } from "react-icons/lu";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";

const OrderOffersModal = ({
  order,
  onClose,
  onAcceptOffer,
  acceptingOfferId
}) => {
  if (!order) return null;

  const offers = order.offers || [];

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-slate-100 dark:border-slate-800">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="text-right">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              عروض الأسعار المقدمة على الطلب
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{order.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 cursor-pointer"
          >
            <LuX size={20} />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {offers.length === 0 ?
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                لا توجد عروض مقدمة على هذا الطلب حتى الآن
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                سيتم إشعارك فور تقديم الفنيين في منطقتك لعروضهم.
              </p>
            </div> :

          offers.map((offer) =>
          <div
            key={offer._id}
            className="p-4 rounded-2xl border border-slate-100 dark:border-slate-700/60 bg-slate-50/70 dark:bg-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
                <div className="space-y-1.5 text-right">
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <CgProfile size={28} className="text-[#025988] dark:text-sky-400" />
                      <FaCheckCircle className="absolute -bottom-0.5 -right-0.5 text-sky-500 dark:text-sky-400 bg-white dark:bg-slate-900 rounded-full text-[10px]" />
                    </div>
                    <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {offer.craftsmanName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400">
                      <FaStar className="text-amber-400" />
                      {offer.craftsmanRating}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    "{offer.message}"
                  </p>

                  <div className="flex items-center gap-3 text-[11px] text-slate-600 dark:text-slate-400">
                    {offer.distance &&
                <span className="inline-flex items-center gap-1">
                        <LuMapPin /> {offer.distance}
                      </span>
                }
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
                      <LuClock /> {offer.availability}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <div className="text-lg font-extrabold text-[#025988] dark:text-sky-400">
                    {offer.price} <span className="text-xs font-medium">ج.م</span>
                  </div>

                  <button
                type="button"
                disabled={acceptingOfferId === offer._id}
                onClick={() => onAcceptOffer(offer._id)}
                className="px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer transition"
              >
                    {acceptingOfferId === offer._id ?
                "جاري القبول..." :
                "قبول العرض"}
                  </button>
                </div>
              </div>
          )
          }
        </div>
      </div>
    </div>);

};

export default OrderOffersModal;