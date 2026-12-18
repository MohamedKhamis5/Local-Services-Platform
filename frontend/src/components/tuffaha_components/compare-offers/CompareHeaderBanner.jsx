/*
 * المكون (Component): CompareHeaderBanner
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders/:id/compare
 * نقاط مهمة للشرح (Key Notes): props: CompareHeaderBanner(order,totalOffers,showAll,setShowAll)؛ تفاعلات: onClick.
 */
import { Link } from "react-router-dom";
import {
  LuChevronLeft,
  LuArrowRight,
  LuShieldCheck,
  LuSparkles } from
"react-icons/lu";

const CompareHeaderBanner = ({
  order,
  totalOffers,
  showAll,
  setShowAll
}) => {
  const shortCode = `#MH-${String(order._id).slice(-4).toUpperCase()}`;

  return (
    <div dir="rtl" className="mb-6 space-y-4">
      
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="مسار التنقل" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 flex-wrap">
          <Link to="/" className="hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors">
            الرئيسية
          </Link>
          <LuChevronLeft className="text-xs" />
          <Link to="/orders" className="hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors">
            طلباتي
          </Link>
          <LuChevronLeft className="text-xs" />
          <Link
            to={`/orders/${order._id}`}
            className="hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors"
          >
            طلب رقم {shortCode}
          </Link>
          <LuChevronLeft className="text-xs" />
          <span className="font-bold text-[#0369a1] dark:text-sky-400">مقارنة عروض الأسعار</span>
        </nav>

        <Link
          to={`/orders/${order._id}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#025988] dark:hover:text-sky-300 hover:border-sky-200 dark:hover:border-sky-500/25 transition"
        >
          <LuArrowRight className="text-sm" />
          <span>العودة لصفحة الطلب</span>
        </Link>
      </div>

      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-right">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              مقارنة عروض الأسعار الواردة
            </h1>
            <span className="px-3 py-1 rounded-full bg-sky-100/80 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 text-xs font-extrabold">
              {totalOffers} عروض متنافسة
            </span>
            <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-400">
              {shortCode}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            قارن بين عروض الفنيين المعتمدين واختر العرض الأنسب من حيث السعر
            والتقييم وسرعة الوصول.
          </p>
        </div>

        {totalOffers > 3 &&
        <div className="inline-flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 self-start md:self-center shrink-0">
            <button
            type="button"
            onClick={() => setShowAll(false)}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
            !showAll ?
            "bg-[#025988] dark:bg-[#0077a8] text-white" :
            "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`
            }
          >
              أفضل 3 عروض
            </button>
            <button
            type="button"
            onClick={() => setShowAll(true)}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
            showAll ?
            "bg-[#025988] dark:bg-[#0077a8] text-white" :
            "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`
            }
          >
              عرض الكل ({totalOffers})
            </button>
          </div>
        }
      </div>

      
      <div className="rounded-2xl bg-gradient-to-l from-sky-50 dark:from-sky-500/10 via-cyan-50/70 dark:via-cyan-500/10 to-emerald-50/60 dark:to-emerald-500/10 border border-sky-200/70 dark:border-sky-500/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 text-right">
          <div className="w-10 h-10 rounded-xl bg-[#025988] dark:bg-[#0077a8] text-white flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-xl" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
              <span>ضمان حماية المشتري والضمان الذهبي</span>
              <LuSparkles className="text-amber-500 text-sm" />
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              يحتفظ نظام مهارتي بالمبلغ بأمان ولا يُحوّل للفني إلا بعد حضوره
              وإتمام الخدمة وموافقتك التامة مع كفالة 30 يوماً.
            </p>
          </div>
        </div>

        <Link
          to="/terms"
          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#025988] dark:text-sky-400 hover:underline shrink-0 self-end sm:self-center"
        >
          <LuShieldCheck className="text-sm" />
          <span>فحص شروط الضمان</span>
        </Link>
      </div>
    </div>);

};

export default CompareHeaderBanner;