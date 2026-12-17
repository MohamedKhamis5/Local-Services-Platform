import { LuLayoutGrid, LuZap } from "react-icons/lu";
import { CATEGORIES } from "../../config/categories";

const icons = {
  all: <LuLayoutGrid />,
  urgent: <LuZap />,
  ...Object.fromEntries(CATEGORIES.map((c) => [c.key, <c.icon key={c.key} />])),
};

// التابات (جميع الطلبات - عاجلة - سباكة ...)
const OrdersTabs = ({ tabs, active, counts, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        let style = "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800";
        if (active === t.key) {
          style = "bg-[#00658f] dark:bg-[#0077a8] text-white";
        } else if (t.key === "urgent") {
          style = "bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400";
        }

        return (
          <button
            key={t.key}
            type="button"
            onClick={() => onChange(t.key)}
            className={
              "flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer " +
              style
            }
          >
            {icons[t.key]}
            {t.name} ({counts[t.key]})
          </button>
        );
      })}
    </div>
  );
};

export default OrdersTabs;
