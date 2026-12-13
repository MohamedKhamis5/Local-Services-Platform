import { useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import {
  LuMapPin,
  LuClock,
  LuShieldCheck,
  LuMessageSquare,
  LuCircleCheck,
  LuSparkles,
  LuArrowLeft,
} from "react-icons/lu";
import { CgProfile } from "react-icons/cg";

const IncomingOffersSection = ({
  orderId,
  offers = [],
  orderStatus,
  acceptedOfferId,
}) => {
  const { id } = useParams();
  const [sortBy, setSortBy] = useState("price_low");

  const targetOrderId = orderId || id || offers[0]?.serviceId;

  const sortedOffers = useMemo(() => {
    const list = [...offers];
    if (sortBy === "price_low") {
      list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "rating") {
      list.sort(
        (a, b) =>
          (Number(b.craftsmanRating) || 0) - (Number(a.craftsmanRating) || 0)
      );
    }
    return list;
  }, [offers, sortBy]);

  const lowestPrice = useMemo(() => {
    if (!offers.length) return null;
    return Math.min(...offers.map((o) => Number(o.price) || 0));
  }, [offers]);

  return (
    <section dir="rtl" className="space-y-4">
      {/* رأس قسم العروض وأزرار المقارنة والترتيب */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="text-right">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              عروض الأسعار الواردة من الحرفيين
            </h2>
            <span className="px-3 py-0.5 rounded-full bg-orange-100 text-[#ff6b00] text-xs font-extrabold">
              {offers.length} عروض متنافسة
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            قارن بين تقييمات الفنيين وأسعارهم لاختيار الأنسب لخدمتك
          </p>
        </div>

        {/* زر المقارنة جنباً إلى جنب + فلاتر الترتيب */}
        {offers.length > 1 && (
          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
            {targetOrderId && (
              <Link
                to={`/orders/${targetOrderId}/compare`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#025988] border border-sky-200/80 text-xs font-extrabold transition"
              >
                <span>مقارنة العروض جنباً إلى جنب</span>
                <LuArrowLeft className="text-sm" />
              </Link>
            )}

            <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setSortBy("rating")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  sortBy === "rating"
                    ? "bg-[#025988] text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                الأعلى تقييماً
              </button>
              <button
                type="button"
                onClick={() => setSortBy("price_low")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  sortBy === "price_low"
                    ? "bg-[#025988] text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                الأقل سعراً
              </button>
            </div>
          </div>
        )}
      </div>

      {/* قائمة العروض */}
      {sortedOffers.length === 0 ? (
        <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-10 text-center space-y-2">
          <p className="text-sm font-extrabold text-slate-700">
            لم تصل عروض أسعار على هذا الطلب بعد
          </p>
          <p className="text-xs text-slate-400">
            الطلب منشور الآن للحرفيين المعتمدين في منطقتك، وستظهر عروضهم هنا فور
            تقديمها.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedOffers.map((offer) => {
            const isBestPrice =
              lowestPrice !== null && Number(offer.price) === lowestPrice;
            const isAccepted =
              offer.status === "accepted" ||
              String(offer._id) === String(acceptedOfferId);
            const checkoutServiceId = offer.serviceId || targetOrderId;

            return (
              <div
                key={offer._id}
                className={`bg-white rounded-3xl p-5 sm:p-6 shadow-xs transition-all ${
                  isAccepted
                    ? "border-2 border-emerald-500 bg-emerald-50/10"
                    : isBestPrice
                    ? "border-2 border-amber-300/80"
                    : "border border-slate-100"
                }`}
              >
                {/* الصف العلوي: بيانات الفني + السعر */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5 text-right">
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
                      <FaCheckCircle className="absolute -bottom-1 -right-1 text-emerald-500 bg-white rounded-full text-sm" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900">
                          {offer.craftsmanName}
                        </h3>

                        {isAccepted ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-extrabold">
                            <LuCircleCheck />
                            <span>تم اختيار هذا الفني</span>
                          </span>
                        ) : isBestPrice ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/70 text-[11px] font-extrabold">
                            <LuSparkles className="text-amber-500" />
                            <span>أفضل عرض من حيث السعر</span>
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0284c7] text-[11px] font-bold">
                            متخصص معتمد
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1">
                        <span>{offer.craftsmanSpecialty}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                          <FaStar className="text-amber-400" />
                          <span>{offer.craftsmanRating}</span>
                          <span className="font-normal text-slate-400">
                            ({offer.reviewsCount} تقييم)
                          </span>
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <LuMapPin className="text-slate-400" />
                          <span>يبعد {offer.distance}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* السعر على اليسار */}
                  <div className="text-right sm:text-left shrink-0 bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-2xl">
                    <div className="text-[11px] text-slate-400">
                      إجمالي السعر المقدم
                    </div>
                    <div className="text-2xl font-extrabold text-[#025988]">
                      {offer.price}{" "}
                      <span className="text-xs font-bold text-slate-600">
                        ج.م
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-emerald-600">
                      شامل الضمان الذهبي 30 يوماً
                    </div>
                  </div>
                </div>

                {/* صندوق تفاصيل وملاحظات الفني */}
                <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/80 text-right mb-4">
                  <div className="text-[11px] font-extrabold text-[#025988] mb-1">
                    تفاصيل وملاحظات الفني على العرض:
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    "{offer.message}"
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500 mt-3 pt-2.5 border-t border-sky-100/80">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <LuClock className="text-sky-600" />
                      <span>التوفر: {offer.availability}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <LuShieldCheck className="text-emerald-600" />
                      <span>ضمان الخدمة: 30 يوماً</span>
                    </span>
                  </div>
                </div>

                {/* أزرار قبول العرض والمحادثة */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {orderStatus === "open" && checkoutServiceId && (
                    <Link
                      to={`/checkout/${checkoutServiceId}/${offer._id}`}
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-white shadow-xs transition ${
                        isBestPrice
                          ? "bg-[#ff6b00] hover:bg-[#e55f00]"
                          : "bg-[#025988] hover:bg-[#0369a1]"
                      }`}
                    >
                      <LuCircleCheck className="text-base" />
                      <span>قبول العرض وحجز الفني</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                  >
                    <LuMessageSquare className="text-sm" />
                    <span>محادثة سريعة مع الفني</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default IncomingOffersSection;