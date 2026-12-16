import { Link } from "react-router-dom";
import { LuLightbulb, LuArrowLeft } from "react-icons/lu";

const MaintenanceTips = () => {
  return (
    <div
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm"
    >
      {/* الهيدر */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <LuLightbulb className="text-sky-500 text-lg shrink-0" />
          <h2 className="text-base font-extrabold text-slate-900">
            إرشادات الصيانة المنزلية
          </h2>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-600 text-[11px] font-bold shrink-0">
          نصيحة الأسبوع
        </span>
      </div>

      {/* محتوى النصيحة */}
      <div className="rounded-2xl bg-slate-50/80 border border-slate-100 p-3.5 text-right">
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80"
          alt="تنظيف فلاتر التكييف"
          className="w-full h-36 object-cover rounded-xl mb-3"
        />

        <h3 className="text-sm font-bold text-slate-900 mb-1.5">
          تنظيف فلاتر التكييف شهرياً يوفر حتى 15% كهرباء
        </h3>

        <p className="text-xs text-slate-500 leading-relaxed mb-3">
          تراكم الغبار يقلل من كفاءة التبريد ويزيد من استهلاك الطاقة ويجهد
          ضاغط الكمبروسر.
        </p>

        <Link
          to="/services/ac"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors"
        >
          <span>احجز خدمة التنظيف الدوري</span>
          <LuArrowLeft className="text-sm" />
        </Link>
      </div>
    </div>
  );
};

export default MaintenanceTips;