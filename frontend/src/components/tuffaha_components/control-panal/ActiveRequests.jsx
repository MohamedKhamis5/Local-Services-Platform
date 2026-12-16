import { Link } from "react-router-dom";
import {
  LuSnowflake,
  LuWrench,
  LuZap,
  LuHammer,
  LuPaintbrush,
  LuHash,
  LuCalendar,
  LuUser,
  LuArrowLeft,
} from "react-icons/lu";

const categoryMeta = {
  cooling: {
    icon: <LuSnowflake className="text-xl" />,
    iconBg: "bg-sky-100/80 text-sky-600",
  },
  plumbing: {
    icon: <LuWrench className="text-xl" />,
    iconBg: "bg-sky-100/80 text-sky-600",
  },
  electricity: {
    icon: <LuZap className="text-xl" />,
    iconBg: "bg-amber-100/70 text-amber-500",
  },
  carpentry: {
    icon: <LuHammer className="text-xl" />,
    iconBg: "bg-orange-100/70 text-orange-600",
  },
  paint: {
    icon: <LuPaintbrush className="text-xl" />,
    iconBg: "bg-purple-100/70 text-purple-600",
  },
  devices: {
    icon: <LuWrench className="text-xl" />,
    iconBg: "bg-emerald-100/70 text-emerald-600",
  },
};

const getStatusBadge = (status, offersCount) => {
  if (status === "scheduled") {
    return {
      label: "بانتظار الزيارة",
      style: "bg-amber-50 text-amber-600",
      dot: "bg-amber-500",
    };
  }
  if (status === "in_progress") {
    return {
      label: "قيد الفحص والتنفيذ",
      style: "bg-purple-50 text-purple-600",
      dot: "bg-purple-500",
    };
  }
  return {
    label: `مفتوح ويستقبل عروض (${offersCount || 0} عروض)`,
    style: "bg-sky-50 text-sky-600",
    dot: "bg-sky-500",
  };
};

const ActiveRequests = ({ requests = [], loading, onNewRequestClick }) => {
  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="text-right">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shrink-0" />
            <h2 className="text-lg font-extrabold text-slate-900">
              أحدث الطلبات النشطة
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            متابعة دقيقة لمراحل الإنجاز ومواعيد زيارات الفنيين
          </p>
        </div>

        <Link
          to="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors"
        >
          <span>عرض كافة الطلبات</span>
          <LuArrowLeft className="text-sm" />
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-slate-400 text-center py-8">
          جاري تحميل طلباتك...
        </p>
      ) : requests.length === 0 ? (
        <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <p className="text-sm font-semibold text-slate-600 mb-3">
            لا توجد طلبات صيانة نشطة حالياً
          </p>
          <button
            type="button"
            onClick={onNewRequestClick}
            className="px-5 py-2.5 rounded-xl bg-[#ff6b00] hover:bg-[#e55f00] text-white text-xs font-bold cursor-pointer transition"
          >
            اطلب أول خدمة صيانة الآن
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => {
            const meta = categoryMeta[req.category] || categoryMeta.plumbing;
            const badge = getStatusBadge(req.status, req.offersCount);
            const shortCode = `MH-${String(req._id).slice(-5).toUpperCase()}`;

            return (
              <div
                key={req._id}
                className="bg-slate-50/70 hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4 transition-colors"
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
                        className="text-sm sm:text-base font-bold text-slate-900 hover:text-[#0284c7] transition-colors"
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

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <LuHash className="text-slate-400" />
                        <span>رقم الطلب: {shortCode}</span>
                      </span>

                      <span className="inline-flex items-center gap-1">
                        <LuCalendar className="text-slate-400" />
                        <span>{req.time}</span>
                      </span>

                      {req.isUrgent && (
                        <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                          <LuZap className="text-amber-500" />
                          <span>طلب بأولوية عاجلة</span>
                        </span>
                      )}
                    </div>

                    {req.technicianName && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 pt-0.5">
                        <LuUser className="text-slate-400 shrink-0" />
                        <span>الفني: {req.technicianName}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 self-end xl:self-center">
                  {req.status === "open" && req.offersCount > 0 && (
                    <Link
                      to={`/orders/${req._id}/compare`}
                      className="px-4 py-2 rounded-xl text-xs bg-[#ff6b00] hover:bg-[#e55f00] text-white font-bold shadow-xs transition"
                    >
                      مقارنة العروض ({req.offersCount})
                    </Link>
                  )}

                  <Link
                    to={`/orders/${req._id}`}
                    className="px-4 py-2 rounded-xl text-xs bg-[#025988] hover:bg-[#0369a1] text-white font-semibold shadow-xs transition"
                  >
                    عرض التفاصيل
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ActiveRequests;