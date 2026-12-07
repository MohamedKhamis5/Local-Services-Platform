import { LuCalendar, LuChevronDown, LuFileText } from "react-icons/lu";

const DashboardTitle = ({ days, setDays }) => {
  return (
    <div className="flex items-start justify-between gap-4 px-2">
      <div className="max-w-[640px]">
        <div className="text-xs text-sky-700 flex items-center gap-1 mb-1">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span> تحديث حي
          ومباشر للمنصة
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          لوحة القيادة والمؤشرات العامة
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          متابعة أداء العمليات الميدانية، نمو المستخدمين، والتدفقات المالية
          لمنصة مهارتي في الوقت الفعلي.
        </p>
      </div>
      <div className="flex flex-col gap-3 items-start">
        <label className="card px-4 py-2 text-sm flex items-center gap-2">
          <LuCalendar className="text-sky-600" />
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="bg-transparent outline-none cursor-pointer"
          >
            <option value={7}>آخر 7 أيام</option>
            <option value={30}>آخر 30 يوما</option>
            <option value={90}>آخر 90 يوما</option>
          </select>
          <LuChevronDown />
        </label>
        <button
          onClick={() => window.print()}
          className="bg-orange-500 text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer print:hidden"
        >
          <LuFileText /> تصدير التقرير الدوري (PDF)
        </button>
      </div>
    </div>
  );
};

export default DashboardTitle;
