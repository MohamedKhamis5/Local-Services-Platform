/*
 * المكون (Component): ServicesToolbar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /manage-services
 * نقاط مهمة للشرح (Key Notes): props: ServicesToolbar(search,onSearch,tabs,category,onCategory,status,onStatus)؛ تفاعلات: onChange, onClick.
 */
import { LuSearch } from "react-icons/lu";


const ServicesToolbar = ({
  search,
  onSearch,
  tabs,
  category,
  onCategory,
  status,
  onStatus
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-5 flex flex-col lg:flex-row gap-4 lg:items-center">
      <label className="flex items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3 lg:w-96">
        <LuSearch className="text-slate-500 dark:text-slate-400 shrink-0" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="ابحث باسم الخدمة أو الكلمات الدلالية..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </label>

      <div className="flex flex-wrap items-center gap-2 flex-1">
        {tabs.map((t) =>
        <button
          key={t.key}
          type="button"
          onClick={() => onCategory(t.key)}
          className={
          "px-4 py-2 rounded-full text-xs font-semibold cursor-pointer " + (
          category === t.key ?
          "bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400" :
          "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300")
          }
        >
            {t.name} ({t.count})
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
        الحالة:
        <select aria-label="حالة الخدمة"
        value={status}
        onChange={(e) => onStatus(e.target.value)}
        className="bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-2 font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
        >
          <option value="all">الكل (نشط ومتوقف)</option>
          <option value="active">نشط فقط</option>
          <option value="paused">متوقف فقط</option>
        </select>
      </div>
    </div>);

};

export default ServicesToolbar;