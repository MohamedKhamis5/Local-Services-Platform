import {
  LuLayoutGrid,
  LuZap,
  LuWrench,
  LuSnowflake,
  LuNavigation,
  LuHammer,
} from "react-icons/lu";

const icons = {
  all: <LuLayoutGrid />,
  urgent: <LuZap />,
  plumbing: <LuWrench />,
  cooling: <LuSnowflake />,
  near: <LuNavigation />,
  carpentry: <LuHammer />,
};

// التابات (جميع الطلبات - عاجلة - سباكة ...)
const OrdersTabs = ({ tabs, active, counts, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((t) => {
        let style = "bg-white text-slate-700 border border-slate-200";
        if (active === t.key) {
          style = "bg-[#00658f] text-white";
        } else if (t.key === "urgent") {
          style = "bg-orange-100 text-orange-700";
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
