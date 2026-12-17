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
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
              عروض الأسعار الواردة من الحرفيين
            </h2>
            <span className="px-3 py-0.5 rounded-full bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-[#ff6b00] text-xs font-extrabold">
              {offers.length} عروض متنافسة
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            قارن بين تقييمات الفنيين وأسعارهم لاختيار الأنسب لخدمتك
          </p>
        </div>

        {/* زر المقارنة جنباً إلى جنب + فلاتر الترتيب */}
        {offers.length > 1 && (
          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
            {targetOrderId && (
              <Link
                to={`/orders/${targetOrderId}/compare`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/25 text-[#025988] dark:text-sky-400 border border-sky-200/80 dark:border-sky-500/25 text-xs font-extrabold transition"
              >
                <span>مقارنة العروض جنباً إلى جنب</span>
                <LuArrowLeft className="text-sm" />
              </Link>
            )}

            <div className="inline-flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setSortBy("rating")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  sortBy === "rating"
                    ? "bg-[#025988] dark:bg-[#0077a8] text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                الأعلى تقييماً
              </button>
              <button
                type="button"
                onClick={() => setSortBy("price_low")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  sortBy === "price_low"
                    ? "bg-[#025988] dark:bg-[#0077a8] text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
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
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
          <p className="text-sm font-extrabold text-slate-700 dark:text-slate-300">
            لم تصل عروض أسعار على هذا الطلب بعد
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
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
                className={`bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 shadow-xs transition-all ${
                  isAccepted
                    ? "border-2 border-emerald-500 bg-emerald-50/10 dark:bg-emerald-500/10"
                    : isBestPrice
                    ? "border-2 border-amber-300/80 dark:border-amber-500/50"
                    : "border border-slate-100 dark:border-slate-800"
                }`}
              >
                {/* الصف العلوي: بيانات الفني + السعر */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5 text-right">
                    <div className="relative shrink-0">
                      {offer.craftsmanAvatar ? (
                        <img loading="lazy" decoding="async"
                          src={offer.craftsmanAvatar}
                          alt={offer.craftsmanName}
                          className="w-13 h-13 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                        />
                      ) : (
                        <div className="w-13 h-13 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 flex items-center justify-center">
                          <CgProfile size={30} />
                        </div>
                      )}
                      <FaCheckCircle className="absolute -bottom-1 -right-1 text-emerald-500 dark:text-emerald-400 bg-white dark:bg-slate-900 rounded-full text-sm" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                          {offer.craftsmanName}
                        </h3>

                        {isAccepted ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[11px] font-extrabold">
                            <LuCircleCheck />
                            <span>تم اختيار هذا الفني</span>
                          </span>
                        ) : isBestPrice ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200/70 dark:border-amber-500/25 text-[11px] font-extrabold">
                            <LuSparkles className="text-amber-500" />
                            <span>أفضل عرض من حيث السعر</span>
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 text-[11px] font-bold">
                            متخصص معتمد
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 mt-1">
                        <span>{offer.craftsmanSpecialty}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-bold text-slate-800 dark:text-slate-200">
                          <FaStar className="text-amber-400" />
                          <span>{offer.craftsmanRating}</span>
                          <span className="font-normal text-slate-600 dark:text-slate-400">
                            ({offer.reviewsCount} تقييم)
                          </span>
                        </span>
                        {offer.distance && (
                          <>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              <LuMapPin className="text-slate-500 dark:text-slate-400" />
                              <span>يبعد {offer.distance}</span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* السعر على اليسار */}
                  <div className="text-right sm:text-left shrink-0 bg-slate-50 dark:bg-slate-800 sm:bg-transparent dark:sm:bg-transparent p-3 sm:p-0 rounded-2xl">
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      إجمالي السعر المقدم
                    </div>
                    <div className="text-2xl font-extrabold text-[#025988] dark:text-sky-400">
                      {offer.price}{" "}
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        ج.م
                      </span>
                    </div>
                    <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      شامل الضمان الذهبي 30 يوماً
                    </div>
                  </div>
                </div>

                {/* صندوق تفاصيل وملاحظات الفني */}
                <div className="p-4 rounded-2xl bg-sky-50/50 dark:bg-sky-500/10 border border-sky-100/80 dark:border-sky-500/25 text-right mb-4">
                  <div className="text-[11px] font-extrabold text-[#025988] dark:text-sky-400 mb-1">
                    تفاصيل وملاحظات الفني على العرض:
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    "{offer.message}"
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 mt-3 pt-2.5 border-t border-sky-100/80 dark:border-sky-500/25">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <LuClock className="text-sky-600 dark:text-sky-400" />
                      <span>التوفر: {offer.availability}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                      <LuShieldCheck className="text-emerald-600 dark:text-emerald-400" />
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
                          ? "bg-[#C2410C] hover:bg-[#9A3412]"
                          : "bg-[#025988] dark:bg-[#0077a8] hover:bg-[#0369a1] dark:hover:bg-[#0369a1]"
                      }`}
                    >
                      <LuCircleCheck className="text-base" />
                      <span>قبول العرض وحجز الفني</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer"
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