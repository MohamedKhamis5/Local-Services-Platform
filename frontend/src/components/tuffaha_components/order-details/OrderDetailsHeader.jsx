/*
 * المكون (Component): OrderDetailsHeader
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders/:id
 * نقاط مهمة للشرح (Key Notes): props: OrderDetailsHeader(order,offersCount,onCancelOrder,cancelling)؛ hooks: useState؛ تفاعلات: onClick.
 */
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
  LuCheck } from
"react-icons/lu";

import { CATEGORIES } from "../../../config/categories";

const categoryLabels = Object.fromEntries(CATEGORIES.map((c) => [c.key, `فئة ${c.label}`]));

const statusConfig = {
  open: {
    label: (count) => `مفتوح - يستقبل عروض الأسعار (${count} عروض متوفرة)`,
    style: "bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 border-sky-100 dark:border-sky-500/25",
    dot: "bg-[#0284c7] dark:bg-sky-500"
  },
  scheduled: {
    label: () => "تم الاتفاق وتعيين الفني المعتمد",
    style: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-500/25",
    dot: "bg-amber-500"
  },
  in_progress: {
    label: () => "قيد التنفيذ الميداني حالياً",
    style: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-100 dark:border-indigo-500/25",
    dot: "bg-indigo-500"
  },
  completed: {
    label: () => "مكتمل بنجاح ومشمول بالضمان",
    style: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/25",
    dot: "bg-emerald-500"
  },
  cancelled: {
    label: () => "تم إلغاء الطلب",
    style: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-500/25",
    dot: "bg-rose-500"
  }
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
      
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="مسار التنقل" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <Link to="/" className="hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors">
            الرئيسية
          </Link>
          <LuChevronLeft className="text-xs" />
          <Link to="/orders" className="hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors">
            طلباتي
          </Link>
          <LuChevronLeft className="text-xs" />
          <span className="font-bold text-[#0369a1] dark:text-sky-400">
            طلب رقم {shortCode}
          </span>
        </nav>

        <Link
          to="/orders"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-[#025988] dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/20 transition"
        >
          <LuArrowRight className="text-sm" />
          <span>العودة لقائمة الطلبات</span>
        </Link>
      </div>

      
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <div className="space-y-2.5 text-right">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-extrabold ${currentStatus.style}`}
              >
                <span className={`w-2 h-2 rounded-full ${currentStatus.dot}`} />
                <span>{currentStatus.label(offersCount)}</span>
              </span>

              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                {shortCode}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
              {order.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-0.5">
              <span className="inline-flex items-center gap-1.5">
                <LuClock className="text-slate-500 dark:text-slate-400 text-sm" />
                <span>الموعد: {order.time || "فوري"}</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <LuMapPin className="text-sky-500 dark:text-sky-400 text-sm" />
                <span>{order.location}</span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <LuWrench className="text-slate-500 dark:text-slate-400 text-sm" />
                <span>{categoryName}</span>
              </span>
            </div>
          </div>

          
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-center">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs font-bold transition cursor-pointer"
            >
              {copied ?
              <>
                  <LuCheck className="text-emerald-600 dark:text-emerald-400 text-sm" />
                  <span className="text-emerald-700 dark:text-emerald-400">تم نسخ الرابط</span>
                </> :

              <>
                  <LuShare2 className="text-sm" />
                  <span>مشاركة الرابط</span>
                </>
              }
            </button>

            {status === "open" &&
            <button
              type="button"
              disabled={cancelling}
              onClick={onCancelOrder}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/25 border border-rose-100 dark:border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs font-bold transition cursor-pointer disabled:opacity-60"
            >
                <LuCircleX className="text-sm" />
                <span>{cancelling ? "جاري الإلغاء..." : "إلغاء الطلب"}</span>
              </button>
            }
          </div>
        </div>
      </div>
    </div>);

};

export default OrderDetailsHeader;