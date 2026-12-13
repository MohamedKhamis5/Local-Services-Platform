import { LuLayoutGrid, LuList } from "react-icons/lu";

// تابات التصنيف + طريقة العرض (شبكة / قائمة)
const PortfolioFilters = ({ tabs, active, onChange, view, onView }) => {
  const viewBtn = (key) =>
    "w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer " +
    (view === key ? "bg-sky-100 text-[#00658f]" : "text-slate-500 hover:bg-slate-100");

  return (
    <div className="flex flex-wrap justify-between items-center gap-3">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            className={
              "px-4 py-2 rounded-full text-xs font-semibold cursor-pointer " +
              (active === t.key ? "bg-sky-100 text-[#00658f]" : "bg-white text-slate-600 shadow-sm")
            }
          >
            {t.name} ({t.count})
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1 text-xs text-slate-500">
        عرض:
        <button type="button" onClick={() => onView("grid")} className={viewBtn("grid")}>
          <LuLayoutGrid />
        </button>
        <button type="button" onClick={() => onView("list")} className={viewBtn("list")}>
          <LuList />
        </button>
      </div>
    </div>
  );
};

export default PortfolioFilters;
