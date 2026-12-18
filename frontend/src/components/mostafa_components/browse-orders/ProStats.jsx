/*
 * المكون (Component): ProStats
 * الوصف (Purpose): يعرض ملخصًا رقميًا أو إحصائيًا لحالة البيانات الحالية.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /browse-orders
 * نقاط مهمة للشرح (Key Notes): props: ProStats(stats).
 */
import { LuAward } from "react-icons/lu";
import { FaStar } from "react-icons/fa";


const ProStats = ({ stats }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-5">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
          <LuAward className="text-[#00658f] dark:text-sky-400 text-lg" />
          مؤشر كفاءة الحرفي المعتمد
        </div>
        <span className="text-[11px] bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-full">
          {stats.level}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-xl font-bold text-[#8a3b00] dark:text-orange-300">
            {Number(stats.rating || 0).toFixed(1)}
            <FaStar className="text-amber-400 text-sm" />
          </div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">تقييم العملاء</div>
        </div>

        <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-[#111C2D] dark:text-slate-100">{stats.jobs}</div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">مهمة ناجحة</div>
        </div>

        <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
            {stats.acceptance == null ? "—" : `${stats.acceptance}%`}
          </div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">نسبة القبول</div>
        </div>
      </div>
    </div>);

};

export default ProStats;