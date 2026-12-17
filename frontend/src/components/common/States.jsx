import { LuCloudOff, LuInbox, LuRefreshCw } from "react-icons/lu";

// حالات موحدة لكل الصفحات: تحميل / لا توجد بيانات / خطأ

export function LoadingState({ text = "جاري التحميل...", className = "" }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-14 text-slate-600 dark:text-slate-400 ${className}`} role="status">
      <div className="w-10 h-10 border-4 border-sky-100 dark:border-sky-500/25 border-t-[#006591] dark:border-t-sky-500 rounded-full animate-spin" />
      <p className="text-sm font-semibold">{text}</p>
    </div>
  );
}

// هيكل رمادي متحرك بدل المحتوى أثناء التحميل
export function SkeletonCards({ count = 3, className = "h-64", grid = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={`grid gap-6 ${grid}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={`rounded-3xl bg-slate-200/60 dark:bg-slate-700/60 animate-pulse ${className}`} />
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon = LuInbox, title, text, action, className = "", titleAs: Title = "h3" }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center gap-3 py-14 px-6 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center text-2xl">
        <Icon />
      </div>
      <Title className="text-base font-extrabold text-slate-800 dark:text-slate-200">{title}</Title>
      {text && <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">{text}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry, className = "" }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center gap-3 py-12 px-6 rounded-3xl border border-rose-100 dark:border-rose-500/25 bg-rose-50/60 dark:bg-rose-500/10 ${className}`} role="alert">
      <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 text-rose-500 dark:text-rose-400 flex items-center justify-center text-2xl">
        <LuCloudOff />
      </div>
      <p className="text-sm font-bold text-rose-700 dark:text-rose-400 max-w-md">{message || "حدث خطأ غير متوقع"}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-500/25 text-rose-700 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 dark:hover:bg-rose-500/25 cursor-pointer"
        >
          <LuRefreshCw />
          إعادة المحاولة
        </button>
      )}
    </div>
  );
}
