/*
 * المكون (Component): OrdersFilterBar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders
 * نقاط مهمة للشرح (Key Notes): props: OrdersFilterBar(activeTab,setActiveTab,counts,searchQuery,setSearchQuery,sortBy,setSortBy,…)؛ تفاعلات: onClick, onChange.
 */
import { LuSearch, LuLayoutGrid, LuList } from "react-icons/lu";

const OrdersFilterBar = ({
  activeTab,
  setActiveTab,
  counts,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  viewMode,
  setViewMode
}) => {
  const tabs = [
  { key: "all", label: "جميع الطلبات", count: counts.all },
  { key: "open", label: "مفتوح ويستقبل عروض", count: counts.open },
  { key: "scheduled", label: "تم الاتفاق وتحديد فني", count: counts.scheduled },
  { key: "in_progress", label: "قيد التنفيذ والزيارة", count: counts.in_progress },
  { key: "completed", label: "مكتملة ومنفذة", count: counts.completed },
  { key: "cancelled", label: "ملغاة", count: counts.cancelled }];


  return (
    <div dir="rtl" className="space-y-4 mb-6">
      
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-2 shadow-2xs flex items-center gap-2 overflow-x-auto flex-nowrap scrollbar-hide">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex shrink-0 items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              isActive ?
              "bg-[#025988] dark:bg-[#0077a8] text-white shadow-xs" :
              "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`
              }
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                isActive ?
                "bg-white/20 text-white" :
                tab.key === "open" && tab.count > 0 ?
                "bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400" :
                "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`
                }
              >
                {tab.count}
              </span>
            </button>);

        })}
      </div>

      
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        
        <div className="relative flex-1 max-w-xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="البحث في طلباتي"
            placeholder="البحث برقم الطلب، الخدمة، أو الحي..."
            className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500 transition"
          />
          <LuSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 text-base pointer-events-none" />
        </div>

        
        <div className="min-w-0 flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-2.5">
          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400 whitespace-nowrap">الترتيب:</span>
            <select aria-label="ترتيب الطلبات"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="min-w-0 max-w-[170px] font-bold text-slate-700 dark:text-slate-300 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="newest">الأحدث أولاً</option>
              <option value="oldest">الأقدم أولاً</option>
              <option value="budget_high">الأعلى ميزانية</option>
            </select>
          </div>

          <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1">
            <button
              type="button"
              aria-label="عرض شبكي"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
              viewMode === "grid" ?
              "bg-[#025988] dark:bg-[#0077a8] text-white" :
              "text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"}`
              }
            >
              <LuLayoutGrid className="text-base" />
            </button>
            <button
              type="button"
              aria-label="عرض قائمة"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
              viewMode === "list" ?
              "bg-[#025988] dark:bg-[#0077a8] text-white" :
              "text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"}`
              }
            >
              <LuList className="text-base" />
            </button>
          </div>
        </div>
      </div>
    </div>);

};

export default OrdersFilterBar;