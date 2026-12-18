/*
 * المكون (Component): OnboardingHeader
 * الوصف (Purpose): يعرض تقدم خطوات التأهيل ونسبة الإكمال وأزرار التنقل بينها.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: OnboardingHeader(step,percent,done,onStep,disabled)؛ تفاعلات: onClick.
 */
import { LuBadgeCheck, LuCheck } from "react-icons/lu";
import { STEPS } from "../../pro-onboarding/steps";


export default function OnboardingHeader({ step, percent, done, onStep, disabled }) {
  const doneCount = Math.round(percent / 25);
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 sm:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400 text-xs font-bold">
            <LuBadgeCheck /> بوابة الشركاء والفنيين المعتمدين
          </span>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-[#111C2D] dark:text-slate-100 mt-3">إعداد ملفك المهني والاعتماد</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-xl leading-relaxed">
            كمّل الخطوات الأربعة، وبعد مراجعة فريق مهارتي تقدر تقدّم عروضك على طلبات العملاء.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: `conic-gradient(#F97316 ${percent * 3.6}deg, var(--ring-track, #FFEDD5) 0deg)` }}
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="نسبة إنجاز الملف المهني"
          >
            <span className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-sm font-extrabold text-[#111C2D] dark:text-slate-100">{doneCount}/4</span>
          </div>
          <div>
            <div className="text-lg font-extrabold text-[#111C2D] dark:text-slate-100">{percent}% مكتمل</div>
            <div className="text-xs text-slate-600 dark:text-slate-400">نسبة إنجاز الملف</div>
          </div>
        </div>
      </div>

      <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-6">
        {STEPS.map((s) => {
          const current = s.n === step;
          const ok = done[s.key];
          return (
            <li key={s.key}>
              <button
                type="button"
                disabled={disabled}
                aria-current={current ? "step" : undefined}
                onClick={() => onStep(s.n)}
                className={`w-full min-h-14 h-full rounded-2xl border p-2 sm:p-3 text-center sm:text-right transition cursor-pointer disabled:cursor-default flex flex-row sm:flex-row items-center gap-2 ${
                current ? "border-[#006591] dark:border-sky-500 bg-sky-50/70 dark:bg-sky-500/10" : "border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"}`
                }
              >
                <span
                  className={`w-8 h-8 rounded-full text-sm font-extrabold flex items-center justify-center shrink-0 ${
                  ok ? "bg-emerald-500 text-white" : current ? "bg-[#006591] dark:bg-[#0077a8] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`
                  }
                >
                  {ok ? <LuCheck aria-label="مكتملة" /> : s.n}
                </span>
                <span className={`min-w-0 text-[11px] sm:text-xs font-bold leading-tight ${current ? "text-[#006591] dark:text-sky-400" : "text-slate-600 dark:text-slate-300"}`}>{s.title}</span>
              </button>
            </li>);

        })}
      </ol>
    </section>);

}