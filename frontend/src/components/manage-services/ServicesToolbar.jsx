import { LuSearch } from "react-icons/lu";

// البحث + تابات التخصص + فلتر الحالة
const ServicesToolbar = ({
  search,
  onSearch,
  tabs,
  category,
  onCategory,
  status,
  onStatus,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col lg:flex-row gap-4 lg:items-center">
      <label className="flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3 lg:w-96">
        <LuSearch className="text-slate-500 shrink-0" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="ابحث باسم الخدمة أو الكلمات الدلالية..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </label>

      <div className="flex flex-wrap items-center gap-2 flex-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => onCategory(t.key)}
            className={
              "px-4 py-2 rounded-full text-xs font-semibold cursor-pointer " +
              (category === t.key
                ? "bg-sky-100 text-[#00658f]"
                : "bg-slate-100 text-slate-600")
            }
          >
            {t.name} ({t.count})
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-500">
        الحالة:
        <select
          value={status}
          onChange={(e) => onStatus(e.target.value)}
          className="bg-slate-100 rounded-xl px-3 py-2 font-semibold text-slate-700 outline-none cursor-pointer"
        >
          <option value="all">الكل (نشط ومتوقف)</option>
          <option value="active">نشط فقط</option>
          <option value="paused">متوقف فقط</option>
        </select>
      </div>
    </div>
  );
};

export default ServicesToolbar;
