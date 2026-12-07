import {
  LuBan,
  LuBuilding2,
  LuClipboardList,
  LuDownload,
  LuSearch,
  LuShieldCheck,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";
import { num } from "./helpers.jsx";
import StatTile from "./ui.jsx";
import { tabList } from "./usersData.js";

const UsersHeader = ({ onExport, onAdd, count }) => {
  return (
    <div className="card p-6 flex items-center justify-between gap-4 print:hidden">
      <div className="flex gap-3 max-w-[560px]">
        <span className="w-1.5 h-10 rounded-full bg-orange-500 mt-1"></span>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            إدارة المستخدمين ومزودي الخدمات
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            متابعة سجلات الحسابات، تصاريح الحرفيين، تدقيق الوثائق والتحكم في
            حالات التفعيل والحظر.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <button
          onClick={onExport}
          className="chip px-5 py-3 text-sm font-bold text-slate-700 flex items-center gap-2 cursor-pointer"
        >
          <LuDownload /> تصدير القائمة (CSV/Excel)
          {count > 0 ? " - " + count + " محدد" : ""}
        </button>
        <button
          onClick={onAdd}
          className="bg-orange-500 text-white font-bold text-sm rounded-xl px-5 py-3 flex items-center gap-2 shadow cursor-pointer"
        >
          <LuUserPlus /> إضافة مستخدم أو فني جديد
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
        note={stats.prosNote || ""}
      />
      <StatTile
        icon={LuClipboardList}
        color="bg-orange-50 text-orange-500"
        title="طلبات توثيق قيد التحقيق"
        value={num(stats.pending)}
        noteColor="text-orange-500"
        note=""
      />
      <StatTile
        icon={LuBan}
        color="bg-red-50 text-red-500"
        title="حسابات مقيدة أو محظورة"
        value={num(stats.restricted)}
        noteColor="text-red-600"
        note=""
      />
    </div>
  );
};

const UsersFilters = ({
  tabs,
  tab,
  setTab,
  search,
  setSearch,
  statusF,
  setStatusF,
  areaF,
  setAreaF,
  areas,
}) => {
  const sel = "bg-transparent outline-none cursor-pointer text-xs";
  return (
    <div className="card p-5 flex flex-col gap-4">
      <div className="flex gap-2 flex-wrap">
        {tabList.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={
              "rounded-full px-4 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer " +
              (tab === t.key
                ? "bg-sky-100 text-sky-800"
                : "bg-slate-100 text-slate-600")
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="البحث بالاسم، رقم الجوال، البريد، أو رقم الهوية الوطنية..."
            className="bg-transparent outline-none w-full text-xs"
          />
        </div>
        <select
          value={statusF}
          onChange={(e) => setStatusF(e.target.value)}
          className={"chip px-4 py-3 " + sel}
        >
          <option value="all">جميع الحالات التشغيلية</option>
          <option value="green">نشط</option>
          <option value="amber">بانتظار الاعتماد</option>
          <option value="red">محظور أو موقوف</option>
        </select>
        <div className="chip px-4 py-3 flex items-center gap-3">
          <LuBuilding2 />
          <select
            value={areaF}
            onChange={(e) => setAreaF(e.target.value)}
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
export default UsersHeader;
