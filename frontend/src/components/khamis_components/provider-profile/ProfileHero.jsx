/*
 * المكون (Component): ProfileHero
 * الوصف (Purpose): يعرض معلومات الهوية والصورة ويتيح التعديلات المرتبطة بالملف الشخصي.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id
 * نقاط مهمة للشرح (Key Notes): props: ProfileHero(provider,metrics)؛ مكونات: ProviderAvatar.
 */
import { MdVerified } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { LuZap, LuTimer, LuMapPin, LuBriefcase, LuAward } from "react-icons/lu";
import ProviderAvatar from "../shared/ProviderAvatar";


export default function ProfileHero({ provider: p, metrics }) {
  const badges = [
  p.instant && { icon: LuZap, text: "يستقبل الطلبات الفورية" },
  p.avgResponseMinutes && p.avgResponseMinutes <= 30 && { icon: LuTimer, text: `استجابة أقل من ${p.avgResponseMinutes <= 15 ? 15 : 30} دقيقة` }].
  filter(Boolean);

  const stats = [
  { label: "الالتزام بالمواعيد", value: metrics.punctuality != null ? `${metrics.punctuality}%` : "—" },
  { label: "متوسط سرعة الرد", value: p.avgResponseMinutes ? `${p.avgResponseMinutes} د` : "—" },
  { label: "رضا العملاء", value: metrics.satisfaction != null ? `${metrics.satisfaction}%` : "—" }];


  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="h-36 sm:h-48 bg-linear-to-l from-[#0b2540] via-[#006591] to-[#0ea5e9] relative">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,white_1px,transparent_1px)] bg-[length:18px_18px]" aria-hidden="true" />
        {badges.length > 0 &&
        <ul className="absolute top-4 left-4 max-w-[calc(100%-2rem)] flex flex-wrap gap-2">
            {badges.map(({ icon: Icon, text }) =>
          <li key={text} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-[11px] font-bold text-slate-800 dark:text-slate-200">
                <Icon className="text-[#F97316]" /> {text}
              </li>
          )}
          </ul>
        }
      </div>

      <div className="px-5 sm:px-8 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          
          <div className="relative w-fit -mt-12">
            <ProviderAvatar name={p.name} src={p.avatar} className="w-24 h-24 sm:w-28 sm:h-28 text-2xl ring-4 ring-white dark:ring-slate-900" />
            {p.verified &&
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1 rounded-full bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5">
                <MdVerified /> معتمد ومفحوص
              </span>
            }
          </div>
          <div className="flex-1 min-w-0 sm:pt-4">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              {p.name}
              {p.verified && <MdVerified className="text-[#006591] dark:text-sky-400" aria-label="حساب موثق" />}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{p.headline}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1">
                <FaStar className="text-amber-400" />
                {p.rating ?
                <>
                    <b className="text-slate-900 dark:text-slate-100 text-sm">{p.rating.toFixed(1)}</b> ({p.reviewsCount} تقييم)
                  </> :

                <span className="font-bold text-emerald-700 dark:text-emerald-400">مهني جديد</span>
                }
              </span>
              {p.experienceYears > 0 &&
              <span className="flex items-center gap-1">
                  <LuAward className="text-[#006591] dark:text-sky-400" /> {p.experienceYears} سنوات خبرة
                </span>
              }
              <span className="flex items-center gap-1">
                <LuBriefcase className="text-[#006591] dark:text-sky-400" /> {p.completedJobs} مهمة مكتملة
              </span>
              {p.city &&
              <span className="flex items-center gap-1">
                  <LuMapPin className="text-[#006591] dark:text-sky-400" /> {[p.city, p.district].filter(Boolean).join(" - ")}
                </span>
              }
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-2 sm:gap-4 mt-6">
          {stats.map((s) =>
          <div key={s.label} className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-3 sm:p-4 text-center">
              <dd className="text-lg sm:text-2xl font-extrabold text-[#006591] dark:text-sky-400">{s.value}</dd>
              <dt className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-1">{s.label}</dt>
            </div>
          )}
        </dl>
      </div>
    </section>);

}