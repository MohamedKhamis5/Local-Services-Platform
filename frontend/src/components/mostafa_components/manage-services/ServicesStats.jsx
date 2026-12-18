/*
 * المكون (Component): ServicesStats
 * الوصف (Purpose): يعرض ملخصًا رقميًا أو إحصائيًا لحالة البيانات الحالية.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /manage-services
 * نقاط مهمة للشرح (Key Notes): props: ServicesStats(stats,acceptance,currency).
 */
import { LuBriefcase, LuZap, LuBanknote, LuCircleCheck } from "react-icons/lu";


const StatCard = ({ title, value, unit, note, noteColor, icon }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-5 flex justify-between items-center">
      <div>
        <div className="text-xs text-slate-600 dark:text-slate-400 mb-2">{title}</div>
        <div>
          <span className="text-3xl font-extrabold text-[#111C2D] dark:text-slate-100">{value}</span>{" "}
          {unit && <span className="text-xs text-slate-600 dark:text-slate-400">{unit}</span>}
        </div>
        <div className={"text-[11px] mt-1 " + noteColor}>{note}</div>
      </div>
      {icon}
    </div>);

};



const ServicesStats = ({ stats, acceptance, currency }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="الخدمات المفعلة"
        value={stats.active}
        note="باقات نشطة"
        noteColor="text-[#00658f] dark:text-sky-400"
        icon={
        <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 flex items-center justify-center text-xl">
            <LuBriefcase />
          </div>
        }
      />

      <StatCard
        title="إجمالي الحجوزات المباشرة"
        value={stats.bookings}
        note="إجمالي حجوزات كل الخدمات"
        noteColor="text-slate-600 dark:text-slate-400"
        icon={
        <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-500 dark:text-sky-400 flex items-center justify-center text-xl">
            <LuZap />
          </div>
        }
      />

      <StatCard
        title="إجمالي أرباح الخدمات الثابتة"
        value={stats.earnings.toLocaleString("en-US")}
        unit={currency}
        note="من الحجوزات المكتملة"
        noteColor="text-slate-600 dark:text-slate-400"
        icon={
        <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-500/10 text-orange-500 flex items-center justify-center text-xl">
            <LuBanknote />
          </div>
        }
      />

      <StatCard
        title="معدل قبول عروضك"
        value={acceptance == null ? "—" : `${acceptance}%`}
        note={acceptance == null ? "يظهر بعد أول رد على عروضك" : "من العروض التي رد عليها العملاء"}
        noteColor="text-slate-600 dark:text-slate-400"
        icon={
        <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl">
            <LuCircleCheck />
          </div>
        }
      />
    </div>);

};

export default ServicesStats;