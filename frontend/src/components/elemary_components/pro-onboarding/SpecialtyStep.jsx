/*
 * المكون (Component): SpecialtyStep
 * الوصف (Purpose): يدير اختيار التخصصات الرئيسية وإضافة تخصص مخصص مخصص.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: SpecialtyStep(form,set,done)؛ hooks: useState؛ مكونات: StepCard؛ تفاعلات: onChange, onClick, onKeyDown.
 */
import { useState } from "react";
import { LuPlus, LuX, LuCheck } from "react-icons/lu";
import StepCard from "./StepCard";
import { fieldClass } from "../../pro-onboarding/steps";
import { CATEGORIES } from "../../../config/categories";
import { MAX_SUB_SPECIALTIES, SUB_SPECIALTIES } from "../../../config/specialties";


export default function SpecialtyStep({ form, set, done }) {
  const [custom, setCustom] = useState("");
  const suggested = SUB_SPECIALTIES[form.mainCategory] || [];
  const extra = form.subSpecialties.filter((s) => !suggested.includes(s));
  const full = form.subSpecialties.length >= MAX_SUB_SPECIALTIES;

  const toggle = (s) => {
    if (form.subSpecialties.includes(s)) set({ subSpecialties: form.subSpecialties.filter((x) => x !== s) });else
    if (!full) set({ subSpecialties: [...form.subSpecialties, s] });
  };
  const addCustom = () => {
    const value = custom.trim().slice(0, 40);
    if (value.length < 2 || full) return;
    if (!form.subSpecialties.includes(value)) set({ subSpecialties: [...form.subSpecialties, value] });
    setCustom("");
  };

  return (
    <StepCard n={1} title="التخصص والمهنة الأساسية" text="حدد مجالك عشان توصلك الطلبات المناسبة" done={done}>
      <label className="block">
        <span className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">المجال المهني الرئيسي</span>
        <select
          value={form.mainCategory}

          onChange={(e) => set({ mainCategory: e.target.value, subSpecialties: [] })}
          className={`${fieldClass} cursor-pointer`}
        >
          <option value="">اختر مجالك</option>
          {CATEGORIES.map((c) =>
          <option key={c.key} value={c.key}>{c.label}</option>
          )}
        </select>
      </label>

      <fieldset>
        <legend className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
          التخصصات الفرعية <span className="font-normal text-slate-600 dark:text-slate-400">({form.subSpecialties.length} من {MAX_SUB_SPECIALTIES})</span>
        </legend>
        {form.mainCategory ?
        <>
            <div className="flex flex-wrap gap-2">
              {suggested.map((s) => {
              const on = form.subSpecialties.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(s)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition cursor-pointer ${
                  on ? "bg-[#006591] dark:bg-[#0077a8] text-white border-[#006591] dark:border-sky-500" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-[#006591]/50 dark:hover:border-sky-500/50"}`
                  }
                >
                    {on ? <LuCheck /> : <LuPlus />} {s}
                  </button>);

            })}
              {extra.map((s) =>
            <button
              key={s}
              type="button"
              onClick={() => toggle(s)}
              aria-label={`حذف ${s}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-500/25 cursor-pointer"
            >
                  {s} <LuX />
                </button>
            )}
            </div>
            <div className="flex gap-2 mt-3">
              <input
              value={custom}
              maxLength={40}
              onChange={(e) => setCustom(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustom();
                }
              }}
              placeholder="أضف تخصصًا غير موجود في القائمة"
              aria-label="تخصص إضافي"
              className={fieldClass}
            />
              <button
              type="button"
              onClick={addCustom}
              disabled={full || custom.trim().length < 2}
              className="px-4 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
                إضافة
              </button>
            </div>
          </> :

        <p className="text-xs text-slate-600 dark:text-slate-400 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">اختر المجال الرئيسي الأول عشان تظهر لك التخصصات المقترحة.</p>
        }
      </fieldset>

      <div className="grid gap-4">
        <label className="block">
          <span className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
            عنوان ملفك <span className="font-normal text-slate-600 dark:text-slate-400">(اختياري)</span>
          </span>
          <input value={form.headline} maxLength={90} onChange={(e) => set({ headline: e.target.value })} placeholder="مثال: فني تكييف وتبريد بخبرة في الصيانة المنزلية" className={fieldClass} />
        </label>
        <label className="block">
          <span className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
            نبذة عنك <span className="font-normal text-slate-600 dark:text-slate-400">(اختياري)</span>
          </span>
          <textarea rows={4} value={form.bio} maxLength={1500} onChange={(e) => set({ bio: e.target.value })} placeholder="اكتب عن خبرتك وطريقة شغلك..." className={`${fieldClass} resize-y`} />
        </label>
      </div>
    </StepCard>);

}