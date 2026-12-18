/*
 * المكون (Component): Pagination
 * الوصف (Purpose): يعرض ترقيم النتائج ويصدر تغييرات الصفحة إلى المكون الأب.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /services, /services/:category, /providers/:id, /reviews
 * نقاط مهمة للشرح (Key Notes): props: Pagination(page,pages,total,perPage,onChange,unit)؛ تفاعلات: onClick.
 */
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";


export default function Pagination({ page, pages, total, perPage, onChange, unit = "نتيجة" }) {
  if (!total) return null;
  const from = (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);

  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1
  );

  const btn = "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-xs text-slate-600 dark:text-slate-400">
        عرض <b className="text-slate-800 dark:text-slate-200">{from}–{to}</b> من أصل <b className="text-slate-800 dark:text-slate-200">{total}</b> {unit}
      </p>
      {pages > 1 &&
      <nav className="flex items-center gap-1.5" aria-label="ترقيم الصفحات">
          <button type="button" className={`${btn} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800`} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="السابق">
            <LuChevronRight />
          </button>
          {nums.map((n, i) =>
        <span key={n} className="flex items-center gap-1.5">
              {i > 0 && n - nums[i - 1] > 1 && <span className="text-slate-600 dark:text-slate-400">…</span>}
              <button
            type="button"
            onClick={() => onChange(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${btn} ${n === page ? "bg-[#006591] dark:bg-[#0077a8] text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}
          >
                {n}
              </button>
            </span>
        )}
          <button type="button" className={`${btn} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800`} disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="التالي">
            <LuChevronLeft />
          </button>
        </nav>
      }
    </div>);

}