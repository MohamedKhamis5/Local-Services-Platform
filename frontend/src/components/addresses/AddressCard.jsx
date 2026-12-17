import { LuMapPin, LuPencil, LuTrash2, LuStar, LuCrosshair } from "react-icons/lu";
import { hasPoint } from "../../lib/addresses";

// كارت عنوان محفوظ — selectable للاختيار في إنشاء الطلب، أو بأزرار الإدارة في الملف الشخصي
export default function AddressCard({ address: a, selected, onSelect, onEdit, onDelete, onSetDefault, busy }) {
  const precise = hasPoint(a);
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${selected || a.isDefault ? "bg-[#006591] dark:bg-[#0077a8] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>
            <LuMapPin />
          </span>
          <span className="font-extrabold text-slate-900 dark:text-slate-100 text-sm truncate">{a.label}</span>
          {a.isDefault && <span className="px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/15 text-[#006591] dark:text-sky-400 text-[10px] font-bold shrink-0">الافتراضي</span>}
        </div>
        {onSelect && (
          <span className={`w-4 h-4 rounded-full border mt-1 flex items-center justify-center shrink-0 ${selected ? "border-[#006591] dark:border-sky-500" : "border-slate-300 dark:border-slate-600"}`}>
            {selected && <span className="w-2 h-2 rounded-full bg-[#006591] dark:bg-sky-500" />}
          </span>
        )}
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
        {[a.city, a.district].filter(Boolean).join(" - ")}
        <br />
        {a.line1}
        {a.details && <span className="text-slate-600 dark:text-slate-400"> • {a.details}</span>}
      </p>
      <span className={`inline-flex items-center gap-1 mt-2 text-[10px] font-bold rounded-lg px-2 py-0.5 ${precise ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400"}`}>
        <LuCrosshair /> {precise ? "إحداثيات دقيقة على الخريطة" : "بدون موقع على الخريطة"}
      </span>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(a)}
        aria-pressed={selected}
        className={`w-full text-right p-4 rounded-2xl border transition cursor-pointer ${selected ? "border-2 border-[#006591] dark:border-sky-500 bg-sky-50/60 dark:bg-sky-500/10" : "border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-700"}`}
      >
        {body}
      </button>
    );
  }

  return (
    <article className={`p-4 rounded-2xl border ${a.isDefault ? "border-[#006591]/40 dark:border-sky-500/40 bg-sky-50/40 dark:bg-sky-500/10" : "border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900"}`}>
      {body}
      <div className="flex flex-wrap items-center gap-3 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold">
        <button type="button" onClick={() => onEdit(a)} disabled={busy} className="inline-flex items-center gap-1 text-[#006591] dark:text-sky-400 hover:underline cursor-pointer disabled:opacity-50">
          <LuPencil /> تعديل
        </button>
        <button type="button" onClick={() => onDelete(a)} disabled={busy} className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 hover:underline cursor-pointer disabled:opacity-50">
          <LuTrash2 /> حذف
        </button>
        {!a.isDefault && (
          <button type="button" onClick={() => onSetDefault(a)} disabled={busy} className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer disabled:opacity-50 mr-auto">
            <LuStar /> تعيين كافتراضي
          </button>
        )}
      </div>
    </article>
  );
}
