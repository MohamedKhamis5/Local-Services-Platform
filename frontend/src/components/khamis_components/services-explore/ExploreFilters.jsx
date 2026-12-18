/*
 * المكون (Component): ExploreFilters
 * الوصف (Purpose): يعرض أدوات الفلترة أو البحث ويحول اختيارات المستخدم للمكون الأب.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /services, /services/:category
 * نقاط مهمة للشرح (Key Notes): props: ExploreFilters(value,counts,onApply,onReset)؛ hooks: useState؛ تفاعلات: onSubmit, onChange, onClick.
 */
import { useState } from "react";
import { LuSlidersHorizontal, LuRotateCcw } from "react-icons/lu";
import { CATEGORIES } from "../../../config/categories";
import { CITY_NAMES, CURRENCY } from "../../../config/locale";

const PRICE_MAX = 3000;

const RATINGS = [
{ value: "4.5", label: "4.5 نجوم فأكثر" },
{ value: "4", label: "4 نجوم فأكثر" },
{ value: "", label: "الكل" }];



export default function ExploreFilters({ value, counts, onApply, onReset }) {
  const [draft, setDraft] = useState(value);
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const toggleCat = (key) =>
  set({ category: draft.category.includes(key) ? draft.category.filter((c) => c !== key) : [...draft.category, key] });

  const box = "rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 space-y-3";
  const title = "text-sm font-extrabold text-slate-900 dark:text-slate-100";
  const check = "w-4 h-4 accent-[#006591] dark:accent-sky-500 cursor-pointer";

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onApply(draft);
      }}
    >
      <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-extrabold">
        <LuSlidersHorizontal className="text-[#006591] dark:text-sky-400" /> تخصيص النتائج
      </div>

      <fieldset className={box}>
        <legend className={`${title} float-right w-full mb-3`}>فئة الخدمة</legend>
        {CATEGORIES.map((c) =>
        <label key={c.key} className="flex items-center justify-between gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer clear-both">
            <span className="flex items-center gap-2">
              <input type="checkbox" className={check} checked={draft.category.includes(c.key)} onChange={() => toggleCat(c.key)} />
              {c.label}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-full px-2 py-0.5">{counts?.[c.key] || 0}</span>
          </label>
        )}
      </fieldset>

      <fieldset className={box}>
        <legend className={`${title} float-right w-full mb-3`}>نطاق السعر</legend>
        <input
          type="range"
          min={50}
          max={PRICE_MAX}
          step={50}
          value={draft.maxPrice || PRICE_MAX}
          onChange={(e) => set({ maxPrice: Number(e.target.value) >= PRICE_MAX ? "" : e.target.value })}
          className="w-full accent-[#006591] dark:accent-sky-500 cursor-pointer clear-both"
          aria-label="أقصى سعر"
        />
        <div className="flex items-center gap-2">
          <label className="flex-1 text-[11px] text-slate-600 dark:text-slate-400">
            من
            <input
              type="number"
              min={0}
              value={draft.minPrice}
              onChange={(e) => set({ minPrice: e.target.value })}
              placeholder="0"
              className="mt-1 w-full rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-sky-600/20 dark:focus:ring-sky-400/30"
            />
          </label>
          <label className="flex-1 text-[11px] text-slate-600 dark:text-slate-400">
            إلى
            <input
              type="number"
              min={0}
              value={draft.maxPrice}
              onChange={(e) => set({ maxPrice: e.target.value })}
              placeholder={`${PRICE_MAX}+`}
              className="mt-1 w-full rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-sky-600/20 dark:focus:ring-sky-400/30"
            />
          </label>
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-400">الأسعار بالـ {CURRENCY}</p>
      </fieldset>

      <fieldset className={box}>
        <legend className={`${title} float-right w-full mb-3`}>المدينة</legend>
        <select aria-label="المدينة"
        value={draft.city}
        onChange={(e) => set({ city: e.target.value })}
        className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-200 outline-none cursor-pointer clear-both"
        >
          <option value="">كل المدن</option>
          {CITY_NAMES.map((c) =>
          <option key={c} value={c}>{c}</option>
          )}
        </select>
      </fieldset>

      <fieldset className={box}>
        <legend className={`${title} float-right w-full mb-3`}>تقييم المهني الأدنى</legend>
        {RATINGS.map((r) =>
        <label key={r.label} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer clear-both">
            <input type="radio" name="minRating" className={check} checked={draft.minRating === r.value} onChange={() => set({ minRating: r.value })} />
            {r.label}
          </label>
        )}
      </fieldset>

      <fieldset className={box}>
        <legend className={`${title} float-right w-full mb-3`}>خيارات التوفر</legend>
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer clear-both">
          <input type="checkbox" className={check} checked={draft.instant} onChange={(e) => set({ instant: e.target.checked })} />
          يستقبل الطلبات الفورية
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
          <input type="checkbox" className={check} checked={draft.verified} onChange={(e) => set({ verified: e.target.checked })} />
          فقط الحرفيين الموثقين رسميًا
        </label>
      </fieldset>

      <div className="grid grid-cols-2 gap-2">
        <button type="submit" className="py-3 rounded-xl bg-[#006591] dark:bg-[#0077a8] hover:bg-[#00507a] dark:hover:bg-[#00507a] text-white text-sm font-bold cursor-pointer">
          تطبيق التخصيص
        </button>
        <button
          type="button"
          onClick={onReset}
          className="py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer inline-flex items-center justify-center gap-1.5"
        >
          <LuRotateCcw /> تفريغ الفلاتر
        </button>
      </div>
    </form>);

}