/*
 * المكون (Component): OrdersFilters
 * الوصف (Purpose): يعرض أدوات الفلترة أو البحث ويحول اختيارات المستخدم للمكون الأب.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /browse-orders
 * نقاط مهمة للشرح (Key Notes): props: OrdersFilters(filters,categories,onChange,resultsCount,onRefresh)؛ تفاعلات: onChange, onClick.
 */
import { LuSearch, LuMapPin, LuArrowUpDown, LuRefreshCw, LuWrench } from "react-icons/lu";
import { CITY_NAMES } from "../../../config/locale";



const OrdersFilters = ({ filters, categories, onChange, resultsCount, onRefresh }) => {
  const box = "flex min-w-0 items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3";
  const select = "bg-transparent outline-none w-full text-sm cursor-pointer";

  return (
    <div className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 sm:p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <label className={box}>
          <LuSearch className="text-slate-500 dark:text-slate-400 shrink-0" />
          <input
            value={filters.search}
            onChange={(e) => onChange("search", e.target.value)}
            placeholder="ابحث بالمنطقة أو المدينة..."
            className="min-w-0 bg-transparent outline-none w-full text-sm"
          />
        </label>

        <div className={box}>
          <LuWrench className="text-slate-500 dark:text-slate-400 shrink-0" />
          <select aria-label="التخصص"
          value={filters.category}
          onChange={(e) => onChange("category", e.target.value)}
          className={select}
          >
            {categories.map((c) =>
            <option key={c.key} value={c.key}>
                {c.name}
              </option>
            )}
          </select>
        </div>

        <div className={box}>
          <LuMapPin className="text-slate-500 dark:text-slate-400 shrink-0" />
          <select aria-label="المحافظة"
          value={filters.city}
          onChange={(e) => onChange("city", e.target.value)}
          className={select}
          >
            <option value="all">كل المحافظات</option>
            {CITY_NAMES.map((c) =>
            <option key={c} value={c}>
                {c}
              </option>
            )}
          </select>
        </div>

        <div className={box}>
          <LuArrowUpDown className="text-slate-500 dark:text-slate-400 shrink-0" />
          <select aria-label="ترتيب الطلبات"
          value={filters.sort}
          onChange={(e) => onChange("sort", e.target.value)}
          className={select}
          >
            <option value="newest">ترتيب: الأحدث نشرا أولا</option>
            <option value="budget">ترتيب: الميزانية الأعلى</option>
            <option value="fewest">ترتيب: الأقل عروضًا</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <span>
            نتائج البحث المباشرة:{" "}
            <b className="text-slate-700 dark:text-slate-300">{resultsCount} طلبا يطابق تفضيلاتك</b>
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-500"></span>
          <span>آخر تحديث: منذ ثوانٍ معدودة</span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="flex min-h-10 shrink-0 items-center gap-1 text-[#00658f] dark:text-sky-400 font-semibold cursor-pointer"
        >
          <LuRefreshCw />
          تحديث القائمة يدويا
        </button>
      </div>
    </div>);

};

export default OrdersFilters;