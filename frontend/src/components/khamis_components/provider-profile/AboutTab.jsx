/*
 * المكون (Component): AboutTab
 * الوصف (Purpose): يعرض نبذة المهني ومعلومات الخبرة ضمن تبويب التعريف بالملف الشخصي.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id
 * نقاط مهمة للشرح (Key Notes): props: AboutTab(provider,services).
 */
import { LuShieldCheck, LuUserCheck, LuLanguages, LuCalendarDays, LuMapPin } from "react-icons/lu";
import { formatDate } from "../../../config/locale";


export default function AboutTab({ provider: p, services }) {
  const maxWarranty = Math.max(30, ...services.map((s) => s.warranty || 0));
  const boxes = [
  { icon: LuShieldCheck, label: "الضمان المقدم", value: `حتى ${maxWarranty} يوم` },
  { icon: LuUserCheck, label: "الفحص الأمني", value: p.verified ? "تم التحقق من الهوية" : "قيد المراجعة" },
  { icon: LuLanguages, label: "اللغات", value: p.languages.join("، ") },
  { icon: LuCalendarDays, label: "عضو منذ", value: formatDate(p.memberSince, { month: "long", year: "numeric" }) }];

  const areas = p.serviceAreas.length ? p.serviceAreas : p.district ? [p.district] : [];

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">السيرة المهنية</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-loose whitespace-pre-line">
          {p.bio || `${p.name} ${p.headline ? `— ${p.headline}` : ""}. لم يضف المهني نبذة تفصيلية بعد.`}
        </p>
      </section>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {boxes.map(({ icon: Icon, label, value }) =>
        <li key={label} className="rounded-2xl border border-slate-100 dark:border-slate-700/60 bg-slate-50/60 dark:bg-slate-800/60 p-4">
            <Icon className="text-xl text-[#006591] dark:text-sky-400 mb-2" />
            <p className="text-[11px] text-slate-600 dark:text-slate-400">{label}</p>
            <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">{value}</p>
          </li>
        )}
      </ul>

      <section className="rounded-2xl border border-slate-100 dark:border-slate-800 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <LuMapPin className="text-[#006591] dark:text-sky-400" /> مناطق التغطية
          </h2>
          {p.city && <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{p.city}</span>}
        </div>
        {areas.length ?
        <ul className="flex flex-wrap gap-2">
            {areas.map((a) =>
          <li key={a} className="px-3 py-1.5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400 text-xs font-bold">{a}</li>
          )}
          </ul> :

        <p className="text-sm text-slate-600 dark:text-slate-400">يغطي معظم أحياء {p.city || "مدينته"}.</p>
        }
        <p className="text-xs text-slate-600 dark:text-slate-400">متوسط الوصول داخل مناطق التغطية خلال 30–45 دقيقة حسب الزحام.</p>
      </section>
    </div>);

}