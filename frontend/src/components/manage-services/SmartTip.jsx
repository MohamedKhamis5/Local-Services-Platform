import { LuLightbulb } from "react-icons/lu";

// شريط النصيحة الذكية
const SmartTip = ({ onApply }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 rounded-2xl p-6 bg-gradient-to-l from-sky-100 via-sky-50 to-orange-100">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-orange-500 text-white flex items-center justify-center text-xl shrink-0">
          <LuLightbulb />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-lg text-[#111C2D]">
              تعديل ضمان الخدمات
            </h3>
            <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
              توصية المنصة
            </span>
          </div>
          <p className="text-sm text-slate-600">
            ارفع ضمان الخدمات التي تقل عن 30 يومًا إلى 30 يومًا.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onApply}
        className="bg-white text-slate-800 text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm cursor-pointer hover:bg-slate-50 shrink-0"
      >
        تطبيق ضمان 30 يومًا
      </button>
    </div>
  );
};

export default SmartTip;
