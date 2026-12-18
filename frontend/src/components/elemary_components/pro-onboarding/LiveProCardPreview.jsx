/*
 * المكون (Component): LiveProCardPreview
 * الوصف (Purpose): يعرض معاينة مباشرة لبطاقة المهني بناءً على بيانات نموذج التأهيل.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: LiveProCardPreview(user,form,approved,goldBadge)؛ مكونات: ProviderAvatar.
 */
import { LuEye, LuMapPin, LuBriefcase, LuAward } from "react-icons/lu";
import { MdVerified } from "react-icons/md";
import ProviderAvatar from "../../khamis_components/shared/ProviderAvatar";
import { categoryLabel } from "../../../config/categories";
import { formatMoney } from "../../../config/locale";


export default function LiveProCardPreview({ user, form, approved, goldBadge }) {
  const name = [user.fname, user.lname].filter(Boolean).join(" ");
  const fee = Number(form.inspectionFee);
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">معاينة حية لكارتك</h2>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-400">
          <LuEye /> كما يراه العملاء
        </span>
      </div>
      <div className="rounded-2xl border border-slate-100 dark:border-slate-700/60 bg-slate-50/50 dark:bg-slate-800/60 p-4 space-y-3">
        <div className="flex items-center gap-3">
          <ProviderAvatar name={name} src={user.avatar} className="w-14 h-14 text-base" />
          <div className="min-w-0">
            <div className="flex items-center gap-1 font-extrabold text-slate-900 dark:text-slate-100">
              <span className="truncate">{name}</span>
              {approved && <MdVerified className="text-[#006591] dark:text-sky-400 shrink-0" title="معتمد" />}
            </div>
            <div className="text-xs font-semibold text-[#006591] dark:text-sky-400 truncate">
              {form.headline || (form.mainCategory ? categoryLabel(form.mainCategory) : "اختر تخصصك")}
            </div>
            {!(user.reviewsCount > 0) &&
            <span className="inline-block mt-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2 py-0.5">مهني جديد</span>
            }
          </div>
        </div>
        {form.subSpecialties.length > 0 &&
        <div className="flex flex-wrap gap-1.5">
            {form.subSpecialties.slice(0, 3).map((s) =>
          <span key={s} className="text-[10px] font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-full px-2 py-0.5">{s}</span>
          )}
            {form.subSpecialties.length > 3 && <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 py-0.5">+{form.subSpecialties.length - 3}</span>}
          </div>
        }
        <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
          <p className="flex items-center gap-1.5">
            <LuBriefcase className="text-slate-500 dark:text-slate-400" /> {form.experienceYears} سنة خبرة
          </p>
          <p className="flex items-center gap-1.5">
            <LuMapPin className="text-slate-500 dark:text-slate-400 shrink-0" />
            <span className="truncate">{[form.city, form.serviceAreas.slice(0, 2).join("، ")].filter(Boolean).join(" - ") || "حدد منطقتك"}</span>
          </p>
          {goldBadge &&
          <p className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400">
              <LuAward /> الشارة الذهبية
            </p>
          }
        </div>
        <div className="flex items-center justify-between border-t border-slate-200/70 dark:border-slate-700 pt-3">
          <span className="text-[11px] text-slate-600 dark:text-slate-400">سعر الكشف</span>
          <span className="font-extrabold text-slate-900 dark:text-slate-100">{fee > 0 ? formatMoney(fee) : "مجاني"}</span>
        </div>
      </div>
    </section>);

}