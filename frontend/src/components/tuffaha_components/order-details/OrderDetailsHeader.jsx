import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuChevronLeft,
  LuClock,
  LuMapPin,
  LuWrench,
  LuShare2,
  LuCircleX,
  LuCheck,
} from "react-icons/lu";

const categoryLabels = {
  plumbing: "فئة السباكة والصيانة",
  electricity: "فئة الكهرباء والإنارة",
  cooling: "فئة التكييف والتبريد",
  carpentry: "فئة النجارة والأثاث",
  paint: "فئة الدهان والديكورات",
  devices: "فئة الأجهزة المنزلية",
};

const statusConfig = {
  open: {
    label: (count) => `مفتوح - يستقبل عروض الأسعار (${count} عروض متوفرة)`,
    style: "bg-sky-50 text-[#0284c7] border-sky-100",
    dot: "bg-[#0284c7]",
  },
  scheduled: {
    label: () => "تم الاتفاق وتعيين الفني المعتمد",
    style: "bg-amber-50 text-amber-700 border-amber-100",
    dot: "bg-amber-500",
  },
  in_progress: {
    label: () => "قيد التنفيذ الميداني حالياً",
    style: "bg-indigo-50 text-indigo-700 border-indigo-100",
    dot: "bg-indigo-500",
  },
  completed: {
    label: () => "مكتمل بنجاح ومشمول بالضمان",
    style: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
  },
  cancelled: {
    label: () => "تم إلغاء الطلب",
    style: "bg-rose-50 text-rose-700 border-rose-100",
    dot: "bg-rose-500",
  },
};

const OrderDetailsHeader = ({ order, offersCount, onCancelOrder, cancelling }) => {
  const [copied, setCopied] = useState(false);

  const status = order.status || "open";
  const currentStatus = statusConfig[status] || statusConfig.open;
  const shortCode = `#MH-${String(order._id).slice(-5).toUpperCase()}`;
  const categoryName = categoryLabels[order.category] || "فئة الصيانة العامة";

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div dir="rtl" className="mb-6 space-y-4">
      {/* شريط التنقل العلوي */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex items-center gap-1.5 text-xs text-slate-400">
          <Link to="/" className="hover:text-[#0284c7] transition-colors">
            الرئيسية
          </Link>
          <LuChevronLeft className="text-xs" />
          <Link to="/orders" className="hover:text-[#0284c7] transition-colors">
            طلباتي
          </Link>
          <LuChevronLeft className="text-xs" />
          <span className="font-bold text-[#0284c7]">
            طلب رقم {shortCode}
          </span>
        </nav>

        <Link
          to="/orders"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#025988] hover:bg-sky-50 transition"
        >
          <LuArrowRight className="text-sm" />
          <span>العودة لقائمة الطلبات</span>
        </Link>
      </div>

      {/* الكارت العلوي الرئيسي للطلب */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* يمين: الحالة + العنوان + البيانات الوصفية */}
          <div className="space-y-2.5 text-right">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold ${currentStatus.style}`}
              >
                <span className={`w-2 h-2 rounded-full ${currentStatus.dot}`} />
                <span>{currentStatus.label(offersCount)}</span>
              </span>

              <span className="px-2.5 py-1 rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-600">
                {shortCode}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 leading-snug">
              {order.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-500 pt-0.5">
              <span className="inline-flex items-center gap-1.5">
                <LuClock className="text-slate-400 text-sm" />
                <span>الموعد: {order.time || "فوري"}</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <LuMapPin className="text-sky-500 text-sm" />
                <span>{order.location}</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <LuWrench className="text-slate-400 text-sm" />
                <span>{categoryName}</span>
              </span>
            </div>
          </div>

          {/* يسار: أزرار المشاركة والإلغاء */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-center">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              {copied ? (
                <>
                  <LuCheck className="text-emerald-600 text-sm" />
                  <span className="text-emerald-700">تم نسخ الرابط</span>
                </>
              ) : (
                <>
                  <LuShare2 className="text-sm" />
                  <span>مشاركة الرابط</span>
                </>
              )}
            </button>

            {status === "open" && (
              <button
                type="button"
                disabled={cancelling}
                onClick={onCancelOrder}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-600 text-xs font-bold transition cursor-pointer disabled:opacity-60"
              >
                <LuCircleX className="text-sm" />
                <span>{cancelling ? "جاري الإلغاء..." : "إلغاء الطلب"}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsHeader;