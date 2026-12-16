import { FaStar, FaCheckCircle } from "react-icons/fa";
import {
  LuClock,
  LuShieldCheck,
  LuMapPin,
  LuMessageSquare,
  LuUser,
  LuCircleCheck,
  LuSparkles,
  LuZap,
} from "react-icons/lu";
import { CgProfile } from "react-icons/cg";

const getOfferHighlight = (offer, idx, minPrice, maxRating) => {
  if (Number(offer.craftsmanRating) === maxRating && idx === 0) {
    return {
      label: "أعلى تقييم وأكثر طلباً",
      badgeStyle: "bg-[#ff6b00] text-white",
      cardBorder: "border-2 border-[#0284c7] shadow-md",
      priceBox: "bg-sky-100/70 border border-sky-200",
      btnStyle: "bg-[#ff6b00] hover:bg-[#e55f00] text-white",
      icon: <LuSparkles className="text-xs" />,
    };
  }
  if (Number(offer.price) === minPrice) {
    return {
      label: "أقل تكلفة",
      badgeStyle: "bg-sky-100 text-[#025988]",
      cardBorder: "border border-slate-200 shadow-xs",
      priceBox: "bg-slate-50 border border-slate-100",
      btnStyle: "bg-[#ff6b00] hover:bg-[#e55f00] text-white",
      icon: <LuZap className="text-xs" />,
    };
  }
  return {
    label: "الأقرب والأسرع",
    badgeStyle: "bg-amber-100 text-amber-800",
    cardBorder: "border border-slate-200 shadow-xs",
    priceBox: "bg-slate-50 border border-slate-100",
    btnStyle: "bg-[#ff6b00] hover:bg-[#e55f00] text-white",
    icon: <LuClock className="text-xs" />,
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
            className={`relative bg-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all ${style.cardBorder}`}
          >
            {/* الشارة العلوية للكارت */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold ${style.badgeStyle}`}
              >
                {style.icon}
                <span>{style.label}</span>
              </span>

              <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                <LuMapPin className="text-sky-500" />
                <span>{offer.distance}</span>
              </span>
            </div>

            <div>
              {/* بيانات الفني */}
              <div className="flex items-center gap-3 text-right mb-3">
                <div className="relative shrink-0">
                  {offer.craftsmanAvatar ? (
                    <img
                      src={offer.craftsmanAvatar}
                      alt={offer.craftsmanName}
                      className="w-13 h-13 rounded-2xl object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-13 h-13 rounded-2xl bg-sky-50 text-[#025988] flex items-center justify-center">
                      <CgProfile size={30} />
                    </div>
                  )}
                  <FaCheckCircle className="absolute -bottom-1 -right-1 text-sky-500 bg-white rounded-full text-sm" />
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {offer.craftsmanName}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {offer.craftsmanSpecialty}
                  </p>
                  <div className="flex items-center gap-1 text-xs mt-1">
                    <FaStar className="text-amber-400" />
                    <span className="font-extrabold text-slate-800">
                      {offer.craftsmanRating}
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      ({offer.reviewsCount} تقييم)
                    </span>
                  </div>
                </div>
              </div>

              {/* صندوق السعر المميز */}
              <div
                className={`rounded-2xl p-4 my-4 flex items-center justify-between ${style.priceBox}`}
              >
                <div className="text-right">
                  <div className="text-[11px] text-slate-500 font-medium">
                    إجمالي العرض المقدم
                  </div>
                  <div className="text-[11px] font-bold text-emerald-600 mt-0.5">
                    شامل الضمان الذهبي
                  </div>
                </div>

                <div className="text-left">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#025988]">
                    {offer.price}
                  </span>{" "}
                  <span className="text-xs font-bold text-slate-600">ج.م</span>
                </div>
              </div>

              {/* تفاصيل الوصول والضمان */}
              <div className="space-y-2.5 text-xs mb-4">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <LuClock className="text-sky-500" />
                    <span>وقت الوصول المتوقع:</span>
                  </span>
                  <span className="font-extrabold text-slate-800">
                    {offer.availability}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <LuShieldCheck className="text-emerald-500" />
                    <span>مدة الضمان المعتمد:</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[11px]">
                    30 يوماً ضمان شامل
                  </span>
                </div>
              </div>

              {/* ملاحظات ومقترح الفني */}
              <div className="p-3.5 rounded-2xl bg-slate-50/90 border border-slate-100 text-right mb-5">
                <div className="text-[11px] font-extrabold text-slate-700 mb-1">
                  ملاحظات ومقترح الفني:
                </div>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  "{offer.message}"
                </p>
              </div>
            </div>

            {/* أزرار القبول والمحادثة والملف الشخصي */}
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
                  className="py-2 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#025988] text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <LuMessageSquare className="text-sm" />
                  <span>محادثة فورية</span>
                </button>

                <button
                  type="button"
                  className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <LuUser className="text-sm" />
                  <span>الملف الشخصي</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CompareOfferCards;