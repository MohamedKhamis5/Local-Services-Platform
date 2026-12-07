import {
  LuDownload,
  LuSearchCheck,
  LuTimer,
  LuTriangleAlert,
} from "react-icons/lu";
import { num } from "./helpers.jsx";
import StatTile from "./ui.jsx";
import { tabList } from "./dispData.js";

const DisputesHeader = ({ stats = {} }) => {
  return (
    <div className="card p-6 flex items-center justify-between gap-4">
      <div className="flex gap-3 flex-1">
        <span className="w-1.5 h-10 rounded-full bg-orange-500 mt-1"></span>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            إدارة البلاغات وفض النزاعات (Dispute &amp; Moderation)
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            مراجعة الشكاوى الميدانية بين العملاء ومقدمي الخدمة، تدقيق وثائق
            الفحص الميداني، والتحكم في ضمان الدفع لحماية حقوق المنظومة.
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <StatTile
          icon={LuTriangleAlert}
          color="bg-red-50 text-red-500"
          title="نزاعات مفتوحة"
          value={num(stats.open)}
        />
        <StatTile
          icon={LuSearchCheck}
          color="bg-orange-50 text-orange-500"
          title="قيد التحقيق"
          value={num(stats.investigating)}
        />
        <StatTile
          icon={LuTimer}
          color="bg-sky-50 text-sky-600"
          title="متوسط الإغلاق (دقيقة)"
          value={num(stats.avgClose)}
        />
      </div>
    </div>
  );
};

const DisputesFilters = ({ tab, setTab, count, sort, setSort, onExport }) => {
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex gap-2 flex-wrap items-center">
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
              {num(count[t.key])}
            </span>
          </button>
        ))}
        <div className="flex-1"></div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="chip px-3 py-2 text-xs outline-none cursor-pointer"
        >
          <option value="new">الترتيب: الأحدث</option>
          <option value="amount">الترتيب: الأعلى ضمانا</option>
        </select>
        <button
          onClick={onExport}
          className="chip px-4 py-2 text-xs font-bold flex items-center gap-2 cursor-pointer"
        >
          <LuDownload /> تصدير CSV
        </button>
      </div>
    </div>
  );
};

export { DisputesFilters };
export default DisputesHeader;
