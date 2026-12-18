/*
 * المكون (Component): PortfolioFilters
 * الوصف (Purpose): يعرض أدوات الفلترة أو البحث ويحول اختيارات المستخدم للمكون الأب.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): props: PortfolioFilters(tabs,active,onChange,view,onView)؛ تفاعلات: onClick.
 */
import { LuLayoutGrid, LuList } from "react-icons/lu";


const PortfolioFilters = ({ tabs, active, onChange, view, onView }) => {
  const viewBtn = (key) =>
  "w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer " + (
  view === key ? "bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700");

  return (
    <div className="flex flex-wrap justify-between items-center gap-3">
      <div className="min-w-0 -mx-3 px-3 flex flex-nowrap gap-2 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
        {tabs.map((t) =>
        <button
          key={t.key}
          type="button"
          onClick={() => onChange(t.key)}
          className={
          "shrink-0 whitespace-nowrap px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer " + (
          active === t.key ? "bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 shadow-sm")
          }
        >
            {t.name} ({t.count})
          </button>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
        عرض:
        <button type="button" aria-label="عرض شبكة" aria-pressed={view === "grid"} onClick={() => onView("grid")} className={viewBtn("grid")}>
          <LuLayoutGrid />
        </button>
        <button type="button" aria-label="عرض قائمة" aria-pressed={view === "list"} onClick={() => onView("list")} className={viewBtn("list")}>
          <LuList />
        </button>
      </div>
    </div>);

};

export default PortfolioFilters;