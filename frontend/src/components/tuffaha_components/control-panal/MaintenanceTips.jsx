/*
 * المكون (Component): MaintenanceTips
 * الوصف (Purpose): يربط أقسام الصفحة بالحالة والبيانات ويضبط تدفق التفاعلات الرئيسية.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { Link } from "react-router-dom";
import { LuLightbulb, LuArrowLeft } from "react-icons/lu";

const MaintenanceTips = () => {
  return (
    <div
      dir="rtl"
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm"
    >
      
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <LuLightbulb className="text-sky-500 dark:text-sky-400 text-lg shrink-0" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            إرشادات الصيانة المنزلية
          </h2>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400 text-[11px] font-bold shrink-0">
          نصيحة الأسبوع
        </span>
      </div>

      
      <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 p-3.5 text-right">
        <img loading="lazy" decoding="async"
        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80"
        alt="تنظيف فلاتر التكييف"
        className="w-full h-36 object-cover rounded-xl mb-3"
        />

        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
          تنظيف فلاتر التكييف شهرياً يوفر حتى 15% كهرباء
        </h3>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
          تراكم الغبار يقلل من كفاءة التبريد ويزيد من استهلاك الطاقة ويجهد
          ضاغط الكمبروسر.
        </p>

        <Link
          to="/services/ac"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-400 transition-colors"
        >
          <span>احجز خدمة التنظيف الدوري</span>
          <LuArrowLeft className="text-sm" />
        </Link>
      </div>
    </div>);

};

export default MaintenanceTips;