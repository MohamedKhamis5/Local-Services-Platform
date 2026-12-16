import {
  LuSearch,
  LuCrosshair,
  LuArrowUpDown,
  LuRefreshCw,
} from "react-icons/lu";

// شريط البحث والفلاتر
const OrdersFilters = ({
  filters,
  categories,
  onChange,
  resultsCount,
  onRefresh,
}) => {
  const box = "flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3";
  const select = "bg-transparent outline-none w-full text-sm cursor-pointer";

  return (
    <div className="bg-white rounded-3xl shadow-sm p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-3">
        <label className={box}>
          <LuSearch className="text-slate-500 shrink-0" />
          <input
            autoFocus={new URLSearchParams(location.search).has("search")}
            value={filters.search}
            onChange={(e) => onChange("search", e.target.value)}
            placeholder="ابحث بالحي (النرجس، الياسمين، الملقا) أو وصف العطل..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </label>

        <div className={box}>
          <select
            value={filters.category}
            onChange={(e) => onChange("category", e.target.value)}
            className={select}
          >
            {categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className={box}>
          <LuCrosshair className="text-slate-500 shrink-0" />
          <select
            value={filters.distance}
            onChange={(e) => onChange("distance", Number(e.target.value))}
            className={select}
          >
            <option value={5}>داخل مدينتي</option>
            <option value={10}>كل المدن</option>
          </select>
        </div>

        <div className={box}>
          <LuArrowUpDown className="text-slate-500 shrink-0" />
          <select
            value={filters.sort}
            onChange={(e) => onChange("sort", e.target.value)}
            className={select}
          >
            <option value="newest">ترتيب: الأحدث نشرا أولا</option>
            <option value="budget">ترتيب: الميزانية الأعلى</option>
            <option value="nearest">ترتيب: مدينتي أولاً</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span>
            نتائج البحث المباشرة:{" "}
            <b className="text-slate-700">{resultsCount} طلبا يطابق تفضيلاتك</b>
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-400"></span>
          <span>آخر تحديث: منذ ثوانٍ معدودة</span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="flex items-center gap-1 text-[#00658f] font-semibold cursor-pointer"
        >
          <LuRefreshCw />
          تحديث القائمة يدويا
        </button>
      </div>
    </div>
  );
};

export default OrdersFilters;
