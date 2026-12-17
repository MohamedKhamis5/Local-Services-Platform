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
  LuFlag,
  LuCircleCheckBig,
  LuTriangleAlert,
} from "react-icons/lu";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { budgetLabel, orderBudget } from "../../../config/requests";
import { CgProfile } from "react-icons/cg";
import { CATEGORY_LABELS as categoryLabels } from "../../../config/categories";
import { PAYMENT_STATUS, timeAgo } from "../../../config/locale";
import { DISPUTE_STATUS, DISPUTE_DECISIONS } from "../../../config/disputes";
import { orderCode } from "../../../lib/orders";

const OrderCard = ({ order, onCancelOrder, onRateOrder, onConfirm, onReport }) => {
  const status = order.status || "open";
  const shortCode = `#${orderCode(order._id)}`;
  const categoryName = categoryLabels[order.category] || "صيانة عامة";
  const detailsPath = `/orders/${order._id}`;
  const payment = PAYMENT_STATUS[order.paymentStatus];
  const dispute = order.dispute;
  const budgetText = budgetLabel(orderBudget(order));

  return (
    <div
      dir="rtl"
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
    >
      <div>
        {/* الصف العلوي: شارة الحالة + التوقيت */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          {status === "open" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-[#ff6b00] text-xs font-extrabold">
              <LuZap className="text-sm" />
              <span>مفتوح - وصل {order.offersCount || 0} عروض جديدة</span>
            </span>
          )}

          {status === "scheduled" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 text-xs font-extrabold">
              <LuCheck className="text-sm" />
              <span>تم تعيين الفني</span>
            </span>
          )}

          {status === "in_progress" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 text-xs font-extrabold">
              <LuClock className="text-sm" />
              <span>قيد التنفيذ الميداني</span>
            </span>
          )}

          {status === "completed" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold">
              <LuCheck className="text-sm" />
              <span>مكتمل بنجاح</span>
            </span>
          )}

          {status === "cancelled" && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-extrabold">
              <LuCircleX className="text-sm" />
              <span>ملغي</span>
            </span>
          )}

          {/* التوقيت على اليسار */}
          <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
            {status === "in_progress" ? (
              <span className="inline-flex items-center gap-1.5 text-orange-700 dark:text-[#ff6b00] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                <span>الفني وصل إلى الموقع</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <LuCalendar className="text-slate-500 dark:text-slate-400" />
                <span>{order.time || "اليوم"}</span>
              </span>
            )}
          </div>
        </div>

        {/* التصنيف ورقم الطلب */}
        <div className="flex items-center gap-2 text-xs mb-2">
          <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 font-bold">
            {categoryName}
          </span>
          <Link
            to={detailsPath}
            className="font-mono font-bold text-slate-600 dark:text-slate-400 hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors"
          >
            {shortCode}
          </Link>
        </div>

        {/* عنوان الطلب */}
        <Link to={detailsPath} className="block group">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-[#025988] dark:group-hover:text-sky-300 transition-colors mb-3 text-right leading-snug">
            {order.title}
          </h2>
        </Link>

        {/* ================== محتوى الحالة 1: مفتوح ويستقبل عروض ================== */}
        {status === "open" && (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400 mb-4">
              <span className="inline-flex items-center gap-1">
                <LuMapPin className="text-sky-500 dark:text-sky-400 shrink-0" />
                <span>{order.location}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <LuBuilding2 className="text-slate-500 dark:text-slate-400 shrink-0" />
                <span>الميزانية التقديرية: {budgetText}</span>
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-sky-50/60 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/25 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 space-x-reverse">
                  {[1, 2, 3]
                    .slice(0, Math.max(1, Math.min(3, order.offersCount || 1)))
                    .map((n) => (
                      <div
                        key={n}
                        className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-sky-100 dark:border-sky-500/25 text-[#025988] dark:text-sky-400 flex items-center justify-center"
                      >
                        <CgProfile size={18} />
                      </div>
                    ))}
                </div>

                <div className="text-right">
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    {order.offersCount > 0
                      ? `${order.offersCount} عروض أسعار متوفرة`
                      : "بانتظار وصول عروض الحرفيين"}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {order.offersCount > 0
                      ? `تتراوح بين ${order.minOfferPrice} إلى ${order.maxOfferPrice} ج.م`
                      : "سيتم إشعارك فور تقديم أول عرض سعر"}
                  </div>
                </div>
              </div>

              {order.avgOfferPrice > 0 && (
                <div className="text-left">
                  <span className="text-xs font-extrabold text-[#0369a1] dark:text-sky-400">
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
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-full bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 flex items-center justify-center font-extrabold text-sm">
                    {order.technicianName?.slice(0, 2) || "فني"}
                  </div>
                  <FaCheckCircle className="absolute -bottom-0.5 -right-0.5 text-sky-500 dark:text-sky-400 bg-white dark:bg-slate-900 rounded-full text-xs" />
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {order.technicianName || "فني معتمد"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 text-[10px] font-bold">
                      موثق
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                    <FaStar className="text-amber-400" />
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {Number(order.technicianRating || 0).toFixed(1)}
                    </span>
                    <span>({order.technicianReviews || 0} تقييم موثق)</span>
                  </div>
                </div>
              </div>

              <div className="text-left shrink-0">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  المبلغ المتفق عليه
                </div>
                <div className="text-base sm:text-lg font-extrabold text-[#025988] dark:text-sky-400">
                  {order.finalPrice || order.budget} ج.م
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <LuMapPin className="text-sky-500 dark:text-sky-400 shrink-0" />
                <span>{order.location}</span>
              </span>
              {payment && (
                <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${payment.cls}`}>
                  {payment.text}
                </span>
              )}
            </div>
          </>
        )}

        {/* ================== محتوى الحالة 3: قيد التنفيذ الميداني ================== */}
        {status === "in_progress" && (
          <>
            <div className="mb-3.5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-600 dark:text-slate-300">
                  مرحلة الإنجاز: {order.stageText || "جاري التنفيذ"}
                </span>
                <span className="font-extrabold text-[#0369a1] dark:text-sky-400">
                  {order.progress || 0}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0284c7] dark:bg-sky-500 transition-all"
                  style={{ width: `${order.progress || 0}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                  {order.technicianName?.slice(0, 3) || "فني"}
                </div>
                <div className="text-right">
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                    {order.technicianName || "فني صيانة معتمد"}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    بدء العمل: {order.startedAt ? timeAgo(order.startedAt) : "الآن"}
                  </div>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                زيارة نشطة
              </span>
            </div>
          </>
        )}

        {/* ================== محتوى الحالة 4: مكتمل بنجاح ================== */}
        {status === "completed" && (
          <>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="text-right">
                {order.rating ? (
                  <>
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <FaStar
                            key={s}
                            className={`text-xs ${s <= order.rating ? "text-amber-400" : "text-slate-200 dark:text-slate-600"}`}
                          />
                        ))}
                      </div>
                      <span>تم تقييم الفني: {order.rating}/5</span>
                    </div>
                    {order.reviewComment && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">"{order.reviewComment}"</p>
                    )}
                  </>
                ) : (
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    {order.stageText || "تم إنهاء العمل"}
                  </div>
                )}
              </div>

              {order.warrantyDays > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400 text-[11px] font-bold">
                  <LuShieldCheck className="text-sm" />
                  <span>مشمول بضمان {order.warrantyDays} يوم</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>
                إجمالي الفاتورة:{" "}
                <strong className="text-slate-900 dark:text-slate-100">
                  {order.finalPrice || order.budget} ج.م
                </strong>
              </span>
              <span>طريقة الدفع: {order.paymentMethod || "—"}</span>
              {payment && (
                <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${payment.cls}`}>
                  {payment.text}
                </span>
              )}
            </div>
          </>
        )}

        {/* البلاغ المرتبط بالطلب (لو موجود) */}
        {dispute && (
          <div className="mt-3 p-3 rounded-2xl bg-rose-50/70 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/25 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400">
              <LuTriangleAlert />
              بلاغ {dispute.number}
              {dispute.decision && ` — ${DISPUTE_DECISIONS[dispute.decision]}`}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold ${DISPUTE_STATUS[dispute.status]?.cls}`}>
              {DISPUTE_STATUS[dispute.status]?.text}
            </span>
          </div>
        )}

        {/* ================== محتوى الحالة 5: ملغي ================== */}
        {status === "cancelled" && (
          <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
            تم إلغاء هذا الطلب بناءً على رغبتك. يمكنك إعادة نشره في أي وقت.
          </p>
        )}
      </div>

      {/* ================== أزرار الإجراءات السفلية لكل حالة ================== */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
        {status === "open" && (
          <>
            <Link
              to={detailsPath}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-extrabold shadow-xs transition"
            >
              <span>استعراض العروض ({order.offersCount || 0})</span>
              <LuArrowLeft className="text-sm" />
            </Link>

            <button
              type="button"
              onClick={() => onCancelOrder(order._id)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition cursor-pointer"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] hover:bg-[#0369a1] dark:hover:bg-[#0369a1] text-white text-xs font-extrabold transition"
            >
              <LuPhone className="text-sm" />
              <span>تفاصيل الموعد والاتصال</span>
            </Link>

            <Link
              to={detailsPath}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/25 text-[#025988] dark:text-sky-400 text-xs font-bold transition"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] hover:bg-[#0369a1] dark:hover:bg-[#0369a1] text-white text-xs font-extrabold transition"
            >
              <LuNavigation className="text-sm" />
              <span>متابعة الفني والتفاصيل</span>
            </Link>

            {order.canReport && (
              <button
                type="button"
                onClick={() => onReport(order)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
              >
                <LuFlag className="text-sm" />
                <span>الإبلاغ عن مشكلة</span>
              </button>
            )}
          </>
        )}

        {/* تأكيد الإنهاء يحرر المبلغ المحجوز للفني */}
        {status === "completed" && order.canConfirm && (
          <div className="w-full flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/25">
            <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              الفني أنهى العمل، أكّد الاستلام لتحويل المستحقات له
            </span>
            <button
              type="button"
              onClick={() => onConfirm(order)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
            >
              <LuCircleCheckBig className="text-sm" />
              <span>تأكيد إنهاء العمل</span>
            </button>
          </div>
        )}

        {(status === "completed" || status === "cancelled") && (
          <>
            <Link
              to="/create-request"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-50 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/25 text-[#025988] dark:text-sky-400 text-xs font-extrabold transition"
            >
              <LuRotateCcw className="text-sm" />
              <span>طلب الصيانة مرة أخرى</span>
            </Link>

            {status === "completed" && order.canReport && (
              <button
                type="button"
                onClick={() => onReport(order)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
              >
                <LuFlag className="text-sm" />
                <span>الإبلاغ عن مشكلة</span>
              </button>
            )}

            {status === "completed" && !order.rating && (
              <button
                type="button"
                onClick={() => onRateOrder(order)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
              >
                <FaStar />
                <span>تقييم الفني الآن</span>
              </button>
            )}

            {status === "completed" && order.rating && (
              <Link
                to={detailsPath}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-[#025988] dark:hover:text-sky-300 transition"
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