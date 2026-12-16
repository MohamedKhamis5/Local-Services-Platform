import { StatTile } from "../dashboard/Widgets.jsx";
import {
  LuBan,LuBuilding2,LuClipboardList,
  LuDownload,LuSearch,LuShieldCheck,
  LuUserPlus,LuUsers,
}
from "react-icons/lu";

import { num }
from "../dashboard/helpers.jsx";

import { tabList }
from "./usersdata.js";

const UsersHead = ({ onExport, onAdd, count }) => {
  return (
    <div className="flex items-start justify-between gap-4 px-2">
      <div className="max-w-[640px]">

        <div className="text-xs text-sky-700 flex items-center gap-1 mb-1">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          سجل الحسابات والتصاريح
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900">
          إدارة المستخدمين ومزودي الخدمات
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          متابعة سجلات الحسابات، تصاريح الحرفيين، تدقيق الوثائق والتحكم في
          حالات التفعيل والحظر.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button onClick={onExport}
          className="chip px-5 py-3 text-sm font-bold text-slate-700 flex items-center gap-2 cursor-pointer">
          <LuDownload />

          تصدير القائمة (CV)
          {count > 0 ? " - " + count + " محدد" : ""}
        </button>

        <button onClick={onAdd}
          className="bg-orange-500 text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer">
          <LuUserPlus />
          إضافة مستخدم أو فني جديد
        </button>
      </div>

    </div>
  );
};

const UsersStats = ({ stats = {} }) => {
  const g = stats.growth;

  return (
    <div className="grid grid-cols-4 gap-4">
      <StatTile
        icon={LuUsers}
        color="bg-sky-50 text-sky-600"
        title="إجمالي المستخدمين"
        value={num(stats.total)}
        noteColor="text-emerald-600"
        note={g === undefined || g === null ? "" : "+" + g + "%"}
      />

      <StatTile
        icon={LuShieldCheck}
        color="bg-sky-50 text-sky-600"
        title="المهنيون المعتمدون"
        value={num(stats.pros)}
        noteColor="text-sky-600"
        note="موثقين"
      />

      <StatTile
        icon={LuClipboardList}
        color="bg-orange-50 text-orange-500"
        title="طلبات توثيق قيد التحقيق"
        value={num(stats.pending)}
        noteColor="text-orange-500"
        note="تحتاج مراجعة"
      />

      <StatTile
        icon={LuBan}
        color="bg-red-50 text-red-500"
        title="حسابات مقيدة أو محظورة"
        value={num(stats.restricted)}
        noteColor="text-red-600"
        note="متابعة إدارية"
      />
    </div>
  );
};

const UsersFilters = ({ tabs, areas, filters, onChange }) => {
  const sel = "bg-transparent outline-none cursor-pointer text-xs";
  const set = (key) => (e) => onChange(key, e.target.value);

  return (
    <div className="card p-5 flex flex-col gap-4">

      <div className="flex gap-2 flex-wrap">
        {tabList.map((t) => (
          <button
            key={t.key}
        
            onClick={() => onChange("tab", t.key)}
            className={"rounded-full px-4 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer " +
              (filters.tab === t.key? "bg-sky-100 text-sky-800": "bg-slate-100 text-slate-600")
            }
          >
            {t.name}

            <span className="bg-white rounded-full px-2 py-0.5 text-[10px] text-sky-600">
              {num(tabs[t.key])}
            </span>
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="chip flex-1 px-4 py-3 flex items-center gap-2 text-sm text-slate-500">
          <LuSearch />

          <input
            value={filters.search}
            onChange={set("search")}
            placeholder="البحث بالاسم، رقم الجوال أو البريد..."
            className="bg-transparent outline-none w-full text-xs"
          />
        </div>
 <select
          value={filters.status}
          onChange={set("status")}
          className={"chip px-4 py-3 " + sel}>
          <option value="all">جميع الحالات التشغيلية</option>
          <option value="green">نشط</option>
          <option value="amber">بانتظار الاعتماد</option>
          <option value="red">محظور أو موقوف</option>
        </select>

        <div className="chip px-4 py-3 flex items-center gap-3">
          <LuBuilding2 />

          <select
            value={filters.area}
            onChange={set("area")}
            className={sel}
          >

            <option value="all">كافة المناطق والمدن</option>

            {areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

      </div>

    </div>
  );
};
export { UsersStats, UsersFilters };
export default UsersHead;