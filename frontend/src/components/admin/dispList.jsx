import { LuArchive, LuFileText, LuScale, LuShieldCheck } from "react-icons/lu";
import { num } from "./helpers.jsx";
import { statusColor, statusName } from "./dispData.js";

const DisputesList = ({
  shownUrgent,
  listCount,
  showAll,
  setShowAll,
  current,
  currency,
  onPick,
}) => {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-sm flex items-center gap-2">
          <LuScale className="text-sky-600" /> قائمة النزاعات{" "}
          {showAll ? "" : "العاجلة"}
        </h3>
        <span className="text-[10px] bg-red-50 text-red-600 rounded-full px-2 py-1">
          {num(shownUrgent.length)} نزاع
        </span>
      </div>
      {shownUrgent.length === 0 && (
        <div className="text-xs text-slate-400 text-center py-6">
          مفيش نزاعات
        </div>
      )}
      {shownUrgent.map((x) => (
        <button
          key={x.id}
          onClick={() => onPick(x.id)}
          className={
            "text-right rounded-xl p-3 border cursor-pointer flex flex-col gap-1 " +
            (current && current.id === x.id
              ? "border-sky-400 bg-sky-50"
              : "border-slate-100 bg-white")
          }
        >
          <span className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500">
              {x.code || "-"}
            </span>
            <span
              className={
                "text-[10px] rounded-full px-2 py-0.5 " +
                (statusColor[x.status] || "")
              }
            >
              {x.statusText || statusName[x.status] || "-"}
            </span>
          </span>
          <span className="text-xs font-bold text-slate-800 leading-5">
            {x.title || "-"}
          </span>
          <span className="text-[11px] text-slate-500">
            {x.amount === undefined ? "-" : num(x.amount) + " " + currency}
          </span>
        </button>
      ))}
      <button
        onClick={() => setShowAll(!showAll)}
        className="chip text-xs font-bold py-2 flex items-center justify-center gap-2 cursor-pointer"
      >
        <LuArchive />{" "}
        {showAll
          ? "عرض العاجلة فقط"
          : "عرض أرشيف النزاعات (" + num(listCount) + ")"}
      </button>
    </div>
  );
};

const DisputesPolicy = ({ policy = {}, onDownload }) => {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <h3 className="font-extrabold text-sm flex items-center gap-2">
        <LuShieldCheck className="text-sky-600" />{" "}
        {policy.title || "ميثاق الضمان الذهبي وسياسة التحكيم"}
      </h3>
      {policy.text && (
        <p className="text-[11px] text-slate-500 leading-5">{policy.text}</p>
      )}
      {(policy.items || []).map((it, i) => (
        <div key={i} className="bg-slate-50 rounded-xl p-3">
          <div className="text-xs font-bold text-slate-800">
            {it.title || "-"}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 leading-5">
            {it.text || "-"}
          </div>
        </div>
      ))}
      <button
        onClick={onDownload}
        className="text-xs font-bold text-sky-700 flex items-center gap-2 cursor-pointer"
      >
        <LuFileText /> تحميل ملف السياسة PDF
      </button>
    </div>
  );
};

export { DisputesList, DisputesPolicy };
