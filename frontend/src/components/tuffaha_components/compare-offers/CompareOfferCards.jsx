/*
 * المكون (Component): CompareOfferCards
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders/:id/compare
 * نقاط مهمة للشرح (Key Notes): props: CompareOfferCards(offers,onSelectOffer)؛ تفاعلات: onClick.
 */
import { FaStar, FaCheckCircle } from "react-icons/fa";
import {
  LuClock,
  LuShieldCheck,
  LuMapPin,
  LuMessageSquare,
  LuUser,
  LuCircleCheck,
  LuSparkles,
  LuZap } from
"react-icons/lu";
import { CgProfile } from "react-icons/cg";

const getOfferHighlight = (offer, idx, minPrice, maxRating) => {
  if (Number(offer.craftsmanRating) === maxRating && idx === 0) {
    return {
      label: "أعلى تقييم وأكثر طلباً",
      badgeStyle: "bg-[#C2410C] text-white",
      cardBorder: "border-2 border-[#0284c7] dark:border-sky-500 shadow-md",
      priceBox: "bg-sky-100/70 dark:bg-sky-500/15 border border-sky-200 dark:border-sky-500/25",
      btnStyle: "bg-[#C2410C] hover:bg-[#9A3412] text-white",
      icon: <LuSparkles className="text-xs" />
    };
  }
  if (Number(offer.price) === minPrice) {
    return {
      label: "أقل تكلفة",
      badgeStyle: "bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400",
      cardBorder: "border border-slate-200 dark:border-slate-700 shadow-xs",
      priceBox: "bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60",
      btnStyle: "bg-[#C2410C] hover:bg-[#9A3412] text-white",
      icon: <LuZap className="text-xs" />
    };
  }
  return {
    label: "الأقرب والأسرع",
    badgeStyle: "bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300",
    cardBorder: "border border-slate-200 dark:border-slate-700 shadow-xs",
    priceBox: "bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60",
    btnStyle: "bg-[#C2410C] hover:bg-[#9A3412] text-white",
    icon: <LuClock className="text-xs" />
  };
};

const CompareOfferCards = ({ offers = [], onSelectOffer }) => {
  if (!offers.length) return null;

  const minPrice = Math.min(...offers.map((o) => Number(o.price) || 0));
  const maxRating = Math.max(
    ...offers.map((o) => Number(o.craftsmanRating) || 0)
  );

  return (
    <div
      dir="rtl"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8"
    >
      {offers.map((offer, idx) => {
        const style = getOfferHighlight(offer, idx, minPrice, maxRating);

        return (
          <div
            key={offer._id}
            className={`relative bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all ${style.cardBorder}`}
          >
            
            <div className="flex items-center justify-between gap-2 mb-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${style.badgeStyle}`}
              >
                {style.icon}
                <span>{style.label}</span>
              </span>

              {offer.distance &&
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
                  <LuMapPin className="text-sky-500 dark:text-sky-400" />
                  <span>{offer.distance}</span>
                </span>
              }
            </div>

            <div>
              
              <div className="flex items-center gap-3 text-right mb-3">
                <div className="relative shrink-0">
                  {offer.craftsmanAvatar ?
                  <img loading="lazy" decoding="async"
                  src={offer.craftsmanAvatar}
                  alt={offer.craftsmanName}
                  className="w-13 h-13 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                  /> :

                  <div className="w-13 h-13 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 flex items-center justify-center">
                      <CgProfile size={30} />
                    </div>
                  }
                  <FaCheckCircle className="absolute -bottom-1 -right-1 text-sky-500 dark:text-sky-400 bg-white dark:bg-slate-900 rounded-full text-sm" />
                </div>

                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {offer.craftsmanName}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {offer.craftsmanSpecialty}
                  </p>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <FaStar className="text-amber-400" />
                    <span className="font-extrabold text-slate-800 dark:text-slate-200">
                      {offer.craftsmanRating}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400 text-[11px]">
                      ({offer.reviewsCount} تقييم)
                    </span>
                  </div>
                </div>
              </div>

              
              <div
                className={`rounded-2xl p-4 my-4 flex items-center justify-between ${style.priceBox}`}
              >
                <div className="text-right">
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                    إجمالي العرض المقدم
                  </div>
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    شامل الضمان الذهبي
                  </div>
                </div>

                <div className="text-left">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#025988] dark:text-sky-400">
                    {offer.price}
                  </span>{" "}
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">ج.م</span>
                </div>
              </div>

              
              <div className="space-y-2.5 text-xs mb-4">
                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                    <LuClock className="text-sky-500 dark:text-sky-400" />
                    <span>وقت الوصول المتوقع:</span>
                  </span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">
                    {offer.availability}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                    <LuShieldCheck className="text-emerald-500 dark:text-emerald-400" />
                    <span>مدة الضمان المعتمد:</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-[11px]">
                    30 يوماً ضمان شامل
                  </span>
                </div>
              </div>

              
              <div className="p-3.5 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-right mb-5">
                <div className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300 mb-1">
                  ملاحظات ومقترح الفني:
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  "{offer.message}"
                </p>
              </div>
            </div>

            
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onSelectOffer(offer)}
                className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold shadow-xs transition cursor-pointer flex items-center justify-center gap-2 ${style.btnStyle}`}
              >
                <LuCircleCheck className="text-base" />
                <span>قبول هذا العرض ({offer.price} ج.م)</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="py-2 px-3 rounded-xl bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/25 text-[#025988] dark:text-sky-400 text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <LuMessageSquare className="text-sm" />
                  <span>محادثة فورية</span>
                </button>

                <button
                  type="button"
                  className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <LuUser className="text-sm" />
                  <span>الملف الشخصي</span>
                </button>
              </div>
            </div>
          </div>);

      })}
    </div>);

};

export default CompareOfferCards;