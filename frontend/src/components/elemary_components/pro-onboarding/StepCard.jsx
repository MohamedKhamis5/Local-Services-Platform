/*
 * المكون (Component): StepCard
 * الوصف (Purpose): يعرض بطاقة خطوة داخل رحلة التأهيل مع حالة الإكمال والمحتوى.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: StepCard(n,title,text,done,pendingText,children).
 */

export default function StepCard({ n, title, text, done, pendingText = "قيد الاستكمال", children }) {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 sm:p-6 space-y-6">
      <div className="flex items-start gap-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 p-4">
        <span className="w-8 h-8 rounded-full bg-[#006591] dark:bg-[#0077a8] text-white text-sm font-extrabold flex items-center justify-center shrink-0">{n}</span>
        <div className="flex-1 min-w-0">
          <h2 className="font-extrabold text-slate-900 dark:text-slate-100">{title}</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{text}</p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${done ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400"}`}>
          {done ? "تم الحفظ" : pendingText}
        </span>
      </div>
      {children}
    </section>);

}