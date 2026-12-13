import { FaStar, FaCheckCircle } from "react-icons/fa";
import { LuMapPin, LuClock, LuMessageSquare } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";

const CraftsmanOffers = ({ offers = [], onAcceptOffer, acceptingId }) => {
  return (
    <section
      id="offers-section"
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="text-right">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b00] shrink-0" />
            <h2 className="text-lg font-extrabold text-slate-900">
              عروض الحرفيين المقترحة والجديدة
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            عروض بأسعار تنافسية بانتظار مراجعتك لبدء العمل
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-medium">
          تحديث تلقائي لحظي
        </span>
      </div>

      {offers.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          لا توجد عروض أسعار معلقة على طلباتك حالياً.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {offers.map((offer) => {
            const isLoading = acceptingId === offer._id;
            const shortCode = `MH-${String(offer.serviceId).slice(-5).toUpperCase()}`;

            return (
              <div
                key={offer._id}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        {offer.craftsmanAvatar ? (
                          <img
                            src={offer.craftsmanAvatar}
                            alt={offer.craftsmanName}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                            <CgProfile size={28} />
                          </div>
                        )}
                        <FaCheckCircle className="absolute -bottom-1 -right-1 text-sky-500 bg-white rounded-full text-sm" />
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-extrabold text-slate-900">
                            {offer.craftsmanName}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-bold">
                            متوفر
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {offer.craftsmanSpecialty}
                        </p>
                      </div>
                    </div>

                    <div className="text-left shrink-0">
                      <span className="text-xl font-extrabold text-slate-900">
                        {offer.price}
                      </span>{" "}
                      <span className="text-xs font-medium text-slate-500">
                        ج.م
                      </span>
                    </div>
                  </div>

                  <div className="my-3.5 px-3 py-2 rounded-xl bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1 font-bold text-slate-800">
                      <FaStar className="text-amber-400 text-xs" />
                      <span>{offer.craftsmanRating}</span>
                      <span className="font-normal text-slate-500">
                        ({offer.reviewsCount} تقييم)
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <LuMapPin className="text-slate-400" />
                      <span>على بعد {offer.distance}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                      <LuClock />
                      <span>{offer.availability}</span>
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-100 text-right mb-4">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      "{offer.message}"
                    </p>
                    <span className="block mt-2 text-[11px] font-bold text-sky-600">
                      لطلب: {offer.serviceTitle} ({shortCode})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => onAcceptOffer(offer._id)}
                    className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-[#ff6b00] hover:bg-[#e55f00] disabled:opacity-60 text-white shadow-xs transition cursor-pointer"
                  >
                    {isLoading ? "جاري التأكيد..." : "قبول العرض"}
                  </button>

                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
                  >
                    <LuMessageSquare className="text-sm" />
                    <span>محادثة</span>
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

export default CraftsmanOffers;