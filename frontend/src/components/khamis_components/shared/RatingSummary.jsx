/*
 * المكون (Component): RatingSummary
 * الوصف (Purpose): يلخص متوسط التقييمات وتوزيع النجوم في النطاق المحدد.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id, /reviews
 * نقاط مهمة للشرح (Key Notes): props: RatingSummary(summary)؛ مكونات: StarRating.
 */
import { LuShieldCheck } from "react-icons/lu";
import StarRating from "./StarRating";
import { REVIEW_CRITERIA } from "../../../config/reviews";


export default function RatingSummary({ summary }) {
  if (!summary) return null;
  const { average, count, distribution = [], criteria = {}, satisfaction } = summary;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-6 grid md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr_1fr] gap-6 items-center">
      <div className="text-center space-y-2">
        <p className="text-5xl font-extrabold text-slate-900 dark:text-slate-100">{average != null ? average.toFixed(1) : "—"}</p>
        <StarRating value={average || 0} size="text-lg" />
        <p className="text-xs text-slate-600 dark:text-slate-400">
          {count ? `من ${count.toLocaleString("ar-EG")} تقييم موثق` : "لا توجد تقييمات بعد"}
        </p>
        {satisfaction != null &&
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2.5 py-1">
            <LuShieldCheck /> رضا العملاء {satisfaction}%
          </span>
        }
      </div>

      <ul className="space-y-2" aria-label="توزيع النجوم">
        {distribution.map((d) =>
        <li key={d.stars} className="flex items-center gap-3 text-xs">
            <span className="w-12 text-slate-600 dark:text-slate-300 font-bold">{d.stars} نجوم</span>
            <span className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <span className="block h-full rounded-full bg-amber-400" style={{ width: `${d.percent}%` }} />
            </span>
            <span className="w-9 text-left text-slate-600 dark:text-slate-400">{d.percent}%</span>
          </li>
        )}
      </ul>

      <ul className="space-y-3 md:col-span-2 lg:col-span-1">
        {REVIEW_CRITERIA.map((c) => {
          const v = criteria[c.key];
          return (
            <li key={c.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-300">{c.label}</span>
                <span className="text-slate-600 dark:text-slate-400">{v != null ? `${v.toFixed(1)} / 5` : "—"}</span>
              </div>
              <span className="block h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <span className="block h-full rounded-full bg-[#006591] dark:bg-sky-500" style={{ width: `${(v || 0) / 5 * 100}%` }} />
              </span>
            </li>);

        })}
      </ul>
    </section>);

}