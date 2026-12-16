import { Link } from "react-router-dom";
import {
  LuZap,
  LuClock,
  LuMapPin,
  LuBuilding2,
  LuArrowLeft,
  LuPencil,
  LuCalendar,
  LuPhone,
  LuMessageSquare,
  LuNavigation,
  LuFileText,
  LuCheck,
  LuShieldCheck,
  LuRotateCcw,
  LuCircleX,
} from "react-icons/lu";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";

const categoryLabels = {
  plumbing: "سباكة وتمديدات",
  electricity: "كهرباء وإنارة",
  cooling: "تكييف وتبريد",
  carpentry: "نجارة وأثاث",
  paint: "دهان وديكورات",
  devices: "أجهزة منزلية",
};

const OrderCard = ({ order, onCancelOrder, onRateOrder }) => {
  const status = order.status || "open";
  const shortCode = `#MH-${String(order._id).slice(-4).toUpperCase()}`;
  const categoryName = categoryLabels[order.category] || "صيانة عامة";
  const detailsPath = `/orders/${order._id}`;

  return (
    <div
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
    >
      <div>
        {/* الصف العلوي: شارة الحالة + التوقيت */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          {status === "open" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#ff6b00] text-xs font-extrabold">
              <LuZap className="text-sm" />
              <span>مفتوح - وصل {order.offersCount || 0} عروض جديدة</span>
            </span>
          )}

          {status === "scheduled" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-[#0284c7] text-xs font-extrabold">
              <LuCheck className="text-sm" />
              <span>تم تعيين الفني (Assigned)</span>
            </span>
          )}

          {status === "in_progress" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 text-[#025988] text-xs font-extrabold">
              <LuClock className="text-sm" />
              <span>قيد التنفيذ الميداني (In Progress)</span>
            </span>
          )}

          {status === "completed" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-extrabold">
              <LuCheck className="text-sm" />
              <span>مكتمل بنجاح (Completed)</span>
            </span>
          )}

          {status === "cancelled" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-extrabold">
              <LuCircleX className="text-sm" />
              <span>ملغي (Cancelled)</span>
            </span>
          )}

          {/* التوقيت على اليسار */}
          <div className="text-xs text-slate-400 font-medium">
            {status === "in_progress" ? (
              <span className="inline-flex items-center gap-1.5 text-[#ff6b00] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                <span>الفني وصل إلى الموقع</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <LuCalendar className="text-slate-400" />
                <span>{order.time || "اليوم"}</span>
              </span>
            )}
          </div>
        </div>

        {/* التصنيف ورقم الطلب */}
        <div className="flex items-center gap-2 text-xs mb-2">
          <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 text-[#025988] font-bold">
            {categoryName}
          </span>
          <Link
            to={detailsPath}
            className="font-mono font-bold text-slate-400 hover:text-[#0284c7] transition-colors"
          >
            {shortCode}
          </Link>
        </div>

        {/* عنوان الطلب */}
        <Link to={detailsPath} className="block group">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#025988] transition-colors mb-3 text-right leading-snug">
            {order.title}
          </h3>
        </Link>

        {/* ================== محتوى الحالة 1: مفتوح ويستقبل عروض ================== */}
        {status === "open" && (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 mb-4">
              <span className="inline-flex items-center gap-1">
                <LuMapPin className="text-sky-500 shrink-0" />
                <span>{order.location}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <LuBuilding2 className="text-slate-400 shrink-0" />
                <span>الميزانية التقديرية: {order.budget} ج.م</span>
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-sky-50/60 border border-sky-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 space-x-reverse">
                  {[1, 2, 3]
                    .slice(0, Math.max(1, Math.min(3, order.offersCount || 1)))
                    .map((n) => (
                      <div
                        key={n}
                        className="w-8 h-8 rounded-full bg-white border-2 border-sky-100 text-[#025988] flex items-center justify-center"
                      >
                        <CgProfile size={18} />
                      </div>
                    ))}
                </div>

                <div className="text-right">
                  <div className="text-xs font-extrabold text-slate-800">
                    {order.offersCount > 0
                      ? `${order.offersCount} عروض أسعار متوفرة`
                      : "بانتظار وصول عروض الحرفيين"}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {order.offersCount > 0
                      ? `تتراوح بين ${order.minOfferPrice} إلى ${order.maxOfferPrice} ج.م`
                      : "سيتم إشعارك فور تقديم أول عرض سعر"}
                  </div>
                </div>
              </div>

              {order.avgOfferPrice > 0 && (
                <div className="text-left">
                  <span className="text-xs font-extrabold text-[#0284c7]">
                    متوسط السعر: {order.avgOfferPrice} ج.م
                  </span>
                </div>
              )}
            </div>
          </>
        )}

        {/* ================== محتوى الحالة 2: تم تعيين الفني ================== */}
        {status === "scheduled" && (
          <>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-sky-100 text-[#025988] flex items-center justify-center font-extrabold text-sm">
                    {order.technicianName?.slice(0, 2) || "فني"}
                  </div>
                  <FaCheckCircle className="absolute -bottom-0.5 -right-0.5 text-sky-500 bg-white rounded-full text-xs" />
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {order.technicianName || "فني معتمد"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 text-[#025988] text-[10px] font-bold">
                      موثق
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                    <FaStar className="text-amber-400" />
                    <span className="font-bold text-slate-700">
                      {order.technicianRating || 4.9}
                    </span>
                    <span>({order.technicianReviews || 24} تقييم موثق)</span>
                  </div>
                </div>
              </div>

              <div className="text-left shrink-0">
                <div className="text-[11px] text-slate-400">
                  المبلغ المتفق عليه
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#025988]">
                  {order.finalPrice || order.budget} ج.م
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <LuMapPin className="text-sky-500 shrink-0" />
              <span>{order.location}</span>
            </div>
          </>
        )}

        {/* ================== محتوى الحالة 3: قيد التنفيذ الميداني ================== */}
        {status === "in_progress" && (
          <>
            <div className="mb-3.5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-600">
                  مرحلة الإنجاز: الفحص والقياس والتشخيص
                </span>
                <span className="font-extrabold text-[#0284c7]">
                  {order.progress || 65}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0284c7] transition-all"
                  style={{ width: `${order.progress || 65}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sky-100 text-[#025988] font-extrabold text-xs flex items-center justify-center shrink-0">
                  {order.technicianName?.slice(0, 3) || "فني"}
                </div>
                <div className="text-right">
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {order.technicianName || "فني صيانة معتمد"}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    بدء العمل: منذ 25 دقيقة
                  </div>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-700">
                زيارة نشطة
              </span>
            </div>
          </>
        )}

        {/* ================== محتوى الحالة 4: مكتمل بنجاح ================== */}
        {status === "completed" && (
          <>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="text-right">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <FaStar key={s} className="text-xs" />
                    ))}
                  </div>
                  <span>تم تقييم الفني: {order.rating || 5}/5</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  "
                  {order.reviewComment ||
                    "عمل متقن، التزام تام بالموعد والنظافة"}
                  "
                </p>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 text-[#025988] text-[11px] font-bold">
                <LuShieldCheck className="text-sm" />
                <span>مشمول بضمان 30 يوم</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                إجمالي الفاتورة المسددة:{" "}
                <strong className="text-slate-900">
                  {order.finalPrice || order.budget} ج.م
                </strong>
              </span>
              <span>طريقة الدفع: {order.paymentMethod || "إلكتروني"}</span>
            </div>
          </>
        )}

        {/* ================== محتوى الحالة 5: ملغي ================== */}
        {status === "cancelled" && (
          <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl">
            تم إلغاء هذا الطلب بناءً على رغبتك. يمكنك إعادة نشره في أي وقت.
          </p>
        )}
      </div>

      {/* ================== أزرار الإجراءات السفلية لكل حالة ================== */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
        {status === "open" && (
          <>
            <Link
              to={detailsPath}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff6b00] hover:bg-[#e55f00] text-white text-xs font-extrabold shadow-xs transition"
            >
              <span>استعراض العروض ({order.offersCount || 0})</span>
              <LuArrowLeft className="text-sm" />
            </Link>

            <button
              type="button"
              onClick={() => onCancelOrder(order._id)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition cursor-pointer"
            >
              <LuPencil className="text-sm" />
              <span>إلغاء الطلب</span>
            </button>
          </>
        )}

        {status === "scheduled" && (
          <>
            <Link
              to={detailsPath}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#025988] hover:bg-[#0369a1] text-white text-xs font-extrabold transition"
            >
              <LuPhone className="text-sm" />
              <span>تفاصيل الموعد والاتصال</span>
            </Link>

            <Link
              to={detailsPath}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#025988] text-xs font-bold transition"
            >
              <LuMessageSquare className="text-sm" />
              <span>محادثة الفني</span>
            </Link>
          </>
        )}

        {status === "in_progress" && (
          <>
            <Link
              to={detailsPath}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#025988] hover:bg-[#0369a1] text-white text-xs font-extrabold transition"
            >
              <LuNavigation className="text-sm" />
              <span>متابعة الفني والتفاصيل</span>
            </Link>

            <Link
              to={detailsPath}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#025988] transition"
            >
              <LuFileText className="text-sm" />
              <span>تقرير الزيارة</span>
            </Link>
          </>
        )}

        {(status === "completed" || status === "cancelled") && (
          <>
            <Link
              to="/create-request"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-[#025988] text-xs font-extrabold transition"
            >
              <LuRotateCcw className="text-sm" />
              <span>طلب الصيانة مرة أخرى</span>
            </Link>

            {status === "completed" && !order.rating && (
              <button
                type="button"
                onClick={() => onRateOrder(order._id)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:underline cursor-pointer"
              >
                <FaStar />
                <span>تقييم الفني الآن</span>
              </button>
            )}

            {status === "completed" && order.rating && (
              <Link
                to={detailsPath}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#025988] transition"
              >
                <LuFileText className="text-sm" />
                <span>تفاصيل الفاتورة والطلب</span>
              </Link>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default OrderCard;