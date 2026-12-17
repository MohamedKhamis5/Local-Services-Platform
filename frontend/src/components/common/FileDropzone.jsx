import { useRef, useState } from "react";
import { LuCloudUpload, LuFileCheck2, LuEye, LuTrash2, LuRefreshCw } from "react-icons/lu";

// منطقة رفع ملف واحد بالسحب والإفلات مع عرض الملف المرفوع
// doc: { name, uploadedAt } أو null — onPick(file) / onDelete() بيكلّموا السيرفر
export default function FileDropzone({ id, title, hint, badge, accept, maxMB = 10, doc, viewUrl, busy, disabled, error, onPick, onDelete }) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);
  const [localError, setLocalError] = useState("");
  const types = accept.split(",").map((t) => t.trim());
  const locked = busy || disabled;

  const pick = (file) => {
    if (!file || locked) return;
    if (!types.includes(file.type)) return setLocalError("الصيغة غير مدعومة، ارفع PNG أو JPG أو PDF");
    if (file.size > maxMB * 1024 * 1024) return setLocalError(`الملف أكبر من ${maxMB} ميجا`);
    setLocalError("");
    onPick(file);
  };
  const message = localError || error;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span id={`${id}-title`} className="text-sm font-bold text-slate-800 dark:text-slate-200">{title}</span>
        {badge}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        aria-labelledby={`${id}-title`}
        onChange={(e) => {
          pick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      {doc ? (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/50 dark:bg-emerald-500/10 p-4 flex flex-wrap items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 text-xl flex items-center justify-center shrink-0">
            <LuFileCheck2 />
          </span>
          <span className="flex-1 min-w-0 basis-40">
            <span className="block text-sm font-bold text-slate-900 dark:text-slate-100 truncate" dir="auto">{doc.name}</span>
            <span className="block text-xs font-semibold text-emerald-700 dark:text-emerald-400">{busy ? "جاري التحديث..." : "تم الرفع بنجاح"}</span>
          </span>
          <span className="flex items-center gap-3 text-xs font-bold">
            <a href={viewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#006591] dark:text-sky-400 hover:underline">
              <LuEye /> عرض
            </a>
            {!disabled && (
              <>
                <button type="button" disabled={busy} onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer disabled:opacity-50">
                  <LuRefreshCw /> استبدال
                </button>
                <button type="button" disabled={busy} onClick={onDelete} className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 hover:underline cursor-pointer disabled:opacity-50">
                  <LuTrash2 /> حذف
                </button>
              </>
            )}
          </span>
        </div>
      ) : (
        <button
          type="button"
          disabled={locked}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            pick(e.dataTransfer.files?.[0]);
          }}
          className={`w-full rounded-2xl border-2 border-dashed p-6 text-center transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
            over ? "border-[#006591] dark:border-sky-500 bg-sky-50 dark:bg-sky-500/10" : message ? "border-rose-300 dark:border-rose-500/50 bg-rose-50/40 dark:bg-rose-500/10" : "border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/60 hover:border-[#006591]/50 dark:hover:border-sky-500/50"
          }`}
        >
          {busy ? (
            <span className="block w-8 h-8 mx-auto border-4 border-sky-100 dark:border-sky-500/25 border-t-[#006591] dark:border-t-sky-500 rounded-full animate-spin" />
          ) : (
            <LuCloudUpload className="mx-auto text-3xl text-[#006591] dark:text-sky-400" />
          )}
          <span className="block mt-2 text-sm font-bold text-slate-800 dark:text-slate-200">{busy ? "جاري الرفع..." : "اسحب الملف هنا أو اضغط للاختيار"}</span>
          <span className="block mt-1 text-xs text-slate-600 dark:text-slate-400">{hint}</span>
        </button>
      )}
      {message && <p role="alert" className="mt-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400">{message}</p>}
    </div>
  );
}
