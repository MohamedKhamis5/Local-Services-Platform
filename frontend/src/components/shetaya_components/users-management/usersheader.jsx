/*
 * المكون (Component): UsersStats, UsersFilters, UsersHead
 * الوصف (Purpose): يعرض عنوان صفحة إدارة المستخدمين وإحصاءاتها ومرشحاتها.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/users
 * نقاط مهمة للشرح (Key Notes): props: UsersStats(stats); UsersFilters(tabs,areas,filters,onChange); UsersHead(onExport,onAdd,count)؛ مكونات: StatTile؛ تفاعلات: onClick, onChange.
 */
import {
  LuBan, LuBuilding2, LuClipboardList,
  LuDownload, LuSearch, LuShieldCheck,
  LuUserPlus, LuUsers } from

"react-icons/lu";

import { StatTile } from "./helpers.jsx";
import { num } from "../../dashboard/format.js";

import { tabList } from
"../../users/usersdata.js";

const UsersHead = ({ onExport, onAdd, count }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 px-2">
      <div className="max-w-[640px]">

        <div className="text-xs text-sky-700 dark:text-sky-400 flex items-center gap-1 mb-1">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          سجل الحسابات والتصاريح
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
          إدارة المستخدمين ومزودي الخدمات
        </h1>

        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          متابعة سجلات الحسابات، تصاريح الحرفيين، تدقيق الوثائق والتحكم في
          حالات التفعيل والحظر.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={onExport}
        className="chip px-5 py-3 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 cursor-pointer">
          <LuDownload />

          تصدير القائمة (CSV)
          {count > 0 ? " - " + count + " محدد" : ""}
        </button>

        <button onClick={onAdd}
        className="bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer">
          <LuUserPlus />
          إضافة مستخدم أو فني جديد
        </button>
      </div>

    </div>);

};

const UsersStats = ({ stats = {} }) => {
  const g = stats.growth;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatTile
        icon={LuUsers}
        color="bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400"
        title="إجمالي المستخدمين"
        value={num(stats.total)}
        noteColor="text-emerald-700 dark:text-emerald-400"
        note={g === undefined || g === null ? "" : (g > 0 ? "+" : "") + g + "%"}
      />

      <StatTile
        icon={LuShieldCheck}
        color="bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400"
        title="المهنيون المعتمدون"
        value={num(stats.pros)}
        noteColor="text-sky-700 dark:text-sky-400"
        note="موثقين"
      />

      <StatTile
        icon={LuClipboardList}
        color="bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-500"
        title="طلبات توثيق قيد التحقيق"
        value={num(stats.pending)}
        noteColor="text-orange-700 dark:text-orange-500"
        note="تحتاج مراجعة"
      />

      <StatTile
        icon={LuBan}
        color="bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400"
        title="حسابات مقيدة أو محظورة"
        value={num(stats.restricted)}
        noteColor="text-red-600 dark:text-red-400"
        note="متابعة إدارية"
      />
    </div>);

};

const UsersFilters = ({ tabs, areas, filters, onChange }) => {
  const sel = "bg-transparent outline-none cursor-pointer text-xs";
  const set = (key) => (e) => onChange(key, e.target.value);

  return (
    <div className="card p-5 flex flex-col gap-4">

      <div className="flex gap-2 overflow-x-auto flex-nowrap scrollbar-hide pb-1">
        {tabList.map((t) =>
        <button
          key={t.key}

          onClick={() => onChange("tab", t.key)}
          className={"shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer " + (
          filters.tab === t.key ? "bg-sky-100 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300")
          }
        >
            {t.name}

            <span className="bg-white dark:bg-slate-900 rounded-full px-2 py-0.5 text-[10px] text-sky-700 dark:text-sky-400">
              {num(tabs[t.key])}
            </span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="chip min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <LuSearch />

          <input aria-label="البحث بالاسم، رقم الموبايل أو البريد..."
          value={filters.search}
          onChange={set("search")}
          placeholder="البحث بالاسم، رقم الموبايل أو البريد..."
          className="bg-transparent outline-none w-full text-xs"
          />
        </div>
 <select aria-label="حالة الحساب"
        value={filters.status}
        onChange={set("status")}
        className={"chip min-w-0 w-full px-3 sm:px-4 py-2.5 sm:py-3 " + sel}>
          <option value="all">جميع الحالات التشغيلية</option>
          <option value="green">نشط</option>
          <option value="amber">بانتظار الاعتماد</option>
          <option value="red">محظور أو موقوف</option>
        </select>

        <div className="chip min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-3">
          <LuBuilding2 />

          <select aria-label="المنطقة أو المدينة"
          value={filters.area}
          onChange={set("area")}
          className={sel}
          >

            <option value="all">كافة المناطق والمدن</option>

            {areas.map((a) =>
            <option key={a} value={a}>
                {a}
              </option>
            )}
          </select>
        </div>

      </div>

    </div>);

};
export { UsersStats, UsersFilters };
export default UsersHead;