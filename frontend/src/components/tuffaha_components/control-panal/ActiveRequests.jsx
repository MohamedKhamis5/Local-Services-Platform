/*
 * المكون (Component): ActiveRequests
 * الوصف (Purpose): يعرض طلبات العميل النشطة ويوفر إجراءات الوصول إليها وإدارتها.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): props: ActiveRequests(requests,loading,onEdit)؛ تفاعلات: onClick.
 */
import { Link } from "react-router-dom";
import {
  LuHash,
  LuCalendar,
  LuUser,
  LuArrowLeft,
  LuZap,
  LuPencil,
  LuNavigation,
  LuFileClock } from
"react-icons/lu";
import { CATEGORIES } from "../../../config/categories";
import { formatDate } from "../../../config/locale";


const categoryMeta = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, { icon: <c.icon className="text-xl" />, iconBg: c.color }])
);

const getStatusBadge = (status, offersCount, isPublished) => {
  if (isPublished === false) {
    return { label: "مسودة غير منشورة", style: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300", dot: "bg-slate-400 dark:bg-slate-500" };
  }
  if (status === "scheduled") {
    return {
      label: "بانتظار الزيارة",
      style: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
      dot: "bg-amber-500"
    };
  }
  if (status === "in_progress") {
    return {
      label: "قيد الفحص والتنفيذ",
      style: "bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400",
      dot: "bg-purple-500"
    };
  }
  return {
    label: `مفتوح ويستقبل عروض (${offersCount || 0} عروض)`,
    style: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400",
    dot: "bg-sky-500"
  };
};

const ActiveRequests = ({ requests = [], loading, onEdit }) => {
  return (
    <section
      dir="rtl"
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="text-right">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shrink-0" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              أحدث الطلبات النشطة
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            متابعة دقيقة لمراحل الإنجاز ومواعيد زيارات الفنيين
          </p>
        </div>

        <Link
          to="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-400 transition-colors"
        >
          <span>عرض كافة الطلبات</span>
          <LuArrowLeft className="text-sm" />
        </Link>
      </div>

      {loading ?
      <div className="space-y-3" aria-label="جاري تحميل طلباتك">
          {[0, 1, 2].map((i) =>
        <div key={i} className="h-24 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
        )}
        </div> :
      requests.length === 0 ?
      <div className="text-center py-8 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">
            لا توجد طلبات صيانة نشطة حالياً
          </p>
          <Link
          to="/create-request"
          className="inline-block px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold transition"
        >
            اطلب خدمة صيانة الآن
          </Link>
        </div> :

      <div className="space-y-4">
          {requests.map((req) => {
          const meta = categoryMeta[req.category] || categoryMeta.plumbing;
          const badge = getStatusBadge(req.status, req.offersCount, req.isPublished);
          const when = [req.date && formatDate(req.date, { day: "numeric", month: "short" }), req.time].filter(Boolean).join(" • ");
          const shortCode = `MH-${String(req._id).slice(-5).toUpperCase()}`;

          return (
            <div
              key={req._id}
              className="bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 rounded-2xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 transition-colors"
            >
                <div className="flex items-start gap-3.5 text-right">
                  <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${meta.iconBg}`}
                >
                    {meta.icon}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                      to={`/orders/${req._id}`}
                      className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors"
                    >
                        {req.title}
                      </Link>
                      <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badge.style}`}
                    >
                        <span
                        className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}
                      />
                        {badge.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <LuHash className="text-slate-500 dark:text-slate-400" />
                        <span>رقم الطلب: {shortCode}</span>
                      </span>

                      <span className="inline-flex items-center gap-1">
                        <LuCalendar className="text-slate-500 dark:text-slate-400" />
                        <span>{when}</span>
                      </span>

                      {req.isUrgent &&
                    <span className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400">
                          <LuZap className="text-amber-500" />
                          <span>طلب بأولوية عاجلة</span>
                        </span>
                    }
                    </div>

                    {req.technicianName &&
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 pt-0.5">
                        <LuUser className="text-slate-500 dark:text-slate-400 shrink-0" />
                        <span>الفني: {req.technicianName}</span>
                      </div>
                  }
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 self-end xl:self-center">
                  {(req.status === "scheduled" || req.status === "in_progress") &&
                <Link
                  to={`/orders/${req._id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs bg-emerald-700 hover:bg-emerald-800 text-white font-bold shadow-xs transition"
                >
                      <LuNavigation /> تتبع الفني
                    </Link>
                }

                  {req.status === "open" &&
                <button
                  type="button"
                  onClick={() => onEdit(req)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold cursor-pointer transition"
                >
                      {req.isPublished === false ? <LuFileClock /> : <LuPencil />}
                      {req.isPublished === false ? "استكمال ونشر" : "تعديل"}
                    </button>
                }

                  {req.status === "open" && req.offersCount > 0 &&
                <Link
                  to={`/orders/${req._id}/compare`}
                  className="px-4 py-2 rounded-xl text-xs bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold shadow-xs transition"
                >
                      مقارنة العروض ({req.offersCount})
                    </Link>
                }

                  <Link
                  to={`/orders/${req._id}`}
                  className="px-4 py-2 rounded-xl text-xs bg-[#025988] dark:bg-[#0077a8] hover:bg-[#0369a1] dark:hover:bg-[#0369a1] text-white font-semibold shadow-xs transition"
                >
                    عرض التفاصيل
                  </Link>
                </div>
              </div>);

        })}
        </div>
      }
    </section>);

};

export default ActiveRequests;