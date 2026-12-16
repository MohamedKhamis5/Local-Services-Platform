import { LuAward } from "react-icons/lu";
import { FaStar } from "react-icons/fa";

// كارت مؤشر كفاءة الحرفي
const ProStats = ({ stats }) => {
  return (
    <div className="bg-white rounded-3xl shadow-sm p-5">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <LuAward className="text-[#00658f] text-lg" />
          أداء الحساب
        </div>
        <span className="text-[11px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
          {stats.level}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-[#F0F3FF] rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-xl font-bold text-[#8a3b00]">
            {stats.rating}
            <FaStar className="text-amber-400 text-sm" />
          </div>
          <div className="text-[11px] text-slate-500">تقييم العملاء</div>
        </div>

        <div className="bg-[#F0F3FF] rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-[#111C2D]">+{stats.jobs}</div>
          <div className="text-[11px] text-slate-500">مهمة ناجحة</div>
        </div>

        <div className="bg-[#F0F3FF] rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-emerald-600">
            {stats.acceptance}%
          </div>
          <div className="text-[11px] text-slate-500">نسبة القبول</div>
        </div>
      </div>
    </div>
  );
};

export default ProStats;
