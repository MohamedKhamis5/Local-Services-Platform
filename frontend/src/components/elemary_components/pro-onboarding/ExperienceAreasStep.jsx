/*
 * المكون (Component): ExperienceAreasStep
 * الوصف (Purpose): يسمح باختيار مناطق الخبرة ويمنع اكتمال الخطوة دون اختيار عنصر.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: ExperienceAreasStep(form,set,done)؛ مكونات: StepCard؛ تفاعلات: onChange, onClick.
 */
import { LuInfo } from "react-icons/lu";
import StepCard from "./StepCard";
import { fieldClass } from "../../pro-onboarding/steps";
import { CITIES, CITY_NAMES, CURRENCY } from "../../../config/locale";
import { MAX_EXPERIENCE_YEARS, MAX_INSPECTION_FEE } from "../../../config/specialties";


export default function ExperienceAreasStep({ form, set, done }) {
  const areas = CITIES[form.city] || [];
  const all = areas.length > 0 && form.serviceAreas.length === areas.length;
  const toggle = (a) =>
  set({ serviceAreas: form.serviceAreas.includes(a) ? form.serviceAreas.filter((x) => x !== a) : [...form.serviceAreas, a] });

  return (
    <StepCard n={2} title="الخبرة والتسعير ونطاق الخدمة" text="البيانات دي بتظهر للعملاء في ملفك العام" done={done}>
      <div className="grid sm:grid-cols-2 gap-6">
        <label className="block">
          <span className="flex items-center justify-between text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">
            سنوات الخبرة
            <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400 text-xs">
              {form.experienceYears >= MAX_EXPERIENCE_YEARS ? `+${MAX_EXPERIENCE_YEARS}` : form.experienceYears} سنة
            </span>
          </span>
          <input
            type="range"
            min="1"
            max={MAX_EXPERIENCE_YEARS}
            value={Math.min(form.experienceYears, MAX_EXPERIENCE_YEARS)}
            onChange={(e) => set({ experienceYears: Number(e.target.value) })}
            className="w-full accent-[#006591] dark:accent-sky-500 cursor-pointer"
          />
          <span className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 mt-1">
            <span>سنة</span>
            <span>+{MAX_EXPERIENCE_YEARS} سنة</span>
          </span>
        </label>

        <label className="block">
          <span className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">سعر الكشف المبدئي</span>
          <span className="relative block">
            <input
              type="number"
              inputMode="numeric"
              min="0"
              max={MAX_INSPECTION_FEE}
              value={form.inspectionFee}
              onChange={(e) => set({ inspectionFee: e.target.value })}
              className={`${fieldClass} pl-24`}
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-600 dark:text-slate-400 pointer-events-none">{CURRENCY} / زيارة</span>
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400 mt-1.5">
            <LuInfo /> اكتب 0 لو الكشف مجاني، والحد الأقصى {MAX_INSPECTION_FEE} {CURRENCY}
          </span>
        </label>
      </div>

      <label className="block">
        <span className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">المحافظة</span>
        <select value={form.city} onChange={(e) => set({ city: e.target.value, serviceAreas: [] })} className={`${fieldClass} cursor-pointer sm:max-w-xs`}>
          <option value="">اختر المحافظة</option>
          {CITY_NAMES.map((c) =>
          <option key={c} value={c}>{c}</option>
          )}
        </select>
      </label>

      <fieldset>
        <legend className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">المناطق والأحياء المغطاة</legend>
        {areas.length ?
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {areas.map((a) => {
              const on = form.serviceAreas.includes(a);
              return (
                <label
                  key={a}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-bold cursor-pointer transition ${
                  on ? "border-[#006591] dark:border-sky-500 bg-sky-50/60 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`
                  }
                >
                    <input type="checkbox" checked={on} onChange={() => toggle(a)} className="w-4 h-4 accent-[#006591] dark:accent-sky-500" />
                    {a}
                  </label>);

            })}
            </div>
            <button type="button" onClick={() => set({ serviceAreas: all ? [] : [...areas] })} className="mt-2.5 text-xs font-bold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer">
              {all ? "إلغاء تحديد الكل" : `تحديد كل مناطق ${form.city}`}
            </button>
          </> :

        <p className="text-xs text-slate-600 dark:text-slate-400 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">اختر المحافظة عشان تظهر لك المناطق.</p>
        }
      </fieldset>
    </StepCard>);

}