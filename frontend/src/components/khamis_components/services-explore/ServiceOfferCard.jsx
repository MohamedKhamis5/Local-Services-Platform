/*
 * المكون (Component): ServiceOfferCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /services, /services/:category
 * نقاط مهمة للشرح (Key Notes): props: ServiceOfferCard(service,date)؛ مكونات: ProviderAvatar.
 */
import { Link } from "react-router-dom";
import { MdVerified } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { LuMapPin, LuShieldCheck, LuClock3, LuZap, LuArrowLeft } from "react-icons/lu";
import ProviderAvatar from "../shared/ProviderAvatar";
import { formatMoney } from "../../../config/locale";
import { getCategory } from "../../../config/categories";

const durationText = (min) => !min ? "" : min < 60 ? `${min} دقيقة` : `${Math.round(min / 60 * 10) / 10} ساعة`;


export default function ServiceOfferCard({ service: s, date }) {
  const p = s.provider;
  const cat = getCategory(s.category);
  const area = [p.city, p.district].filter(Boolean).join(" - ");
  const bookParams = new URLSearchParams({ category: s.category, title: s.title });
  if (date) bookParams.set("date", date);

  const tags = [
  s.warranty > 0 && { icon: LuShieldCheck, text: `ضمان ${s.warranty} يوم`, cls: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  s.duration > 0 && { icon: LuClock3, text: `مدة التنفيذ ${durationText(s.duration)}`, cls: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  p.instant && { icon: LuZap, text: "يستقبل الطلبات الفورية", cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" }].
  filter(Boolean);

  return (
    <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-shadow p-5 sm:p-6 flex flex-col gap-4">
      <header className="flex items-start gap-3">
        <div className="relative shrink-0">
          <ProviderAvatar name={p.name} src={p.avatar} className="w-14 h-14 text-base" />
          {p.verified &&
          <span className="absolute -bottom-1 -left-1 bg-white dark:bg-slate-900 rounded-full p-0.5" title="موثق رسميًا">
              <MdVerified className="text-[#006591] dark:text-sky-400 text-lg" />
            </span>
          }
        </div>
        <div className="flex-1 min-w-0">
          <Link to={`/providers/${p.id}`} className="font-extrabold text-slate-900 dark:text-slate-100 hover:text-[#006591] dark:hover:text-sky-300 block truncate">
            {p.name}
          </Link>
          <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
            {p.headline}
            {p.experienceYears ? ` • ${p.experienceYears} سنوات خبرة` : ""}
          </p>
        </div>
        <div className="text-left shrink-0">
          <p className="text-lg font-extrabold text-[#006591] dark:text-sky-400 leading-none">{formatMoney(s.price)}</p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">للخدمة</p>
        </div>
      </header>

      <div>
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full mb-2 ${cat.color}`}>
          <cat.icon /> {cat.label}
        </span>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">{s.title}</h3>
        {s.description && <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1 line-clamp-2">{s.description}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
        <span className="flex items-center gap-1">
          <FaStar className="text-amber-400" />
          {p.rating ?
          <>
              <b className="text-slate-900 dark:text-slate-100">{p.rating.toFixed(1)}</b> ({p.reviewsCount} تقييم)
            </> :

          <span className="text-emerald-700 dark:text-emerald-400 font-bold">مهني جديد</span>
          }
        </span>
        {area &&
        <span className="flex items-center gap-1">
            <LuMapPin className="text-slate-500 dark:text-slate-400" /> {area}
          </span>
        }
        {p.completedJobs > 0 && <span>{p.completedJobs} طلب منجز</span>}
      </div>

      {tags.length > 0 &&
      <ul className="flex flex-wrap gap-2">
          {tags.map(({ icon: Icon, text, cls }) =>
        <li key={text} className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg ${cls}`}>
              <Icon /> {text}
            </li>
        )}
        </ul>
      }

      <footer className="mt-auto grid grid-cols-2 gap-2 pt-2">
        <Link
          to={`/create-request?${bookParams}`}
          className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold transition"
        >
          احجز الآن <LuArrowLeft />
        </Link>
        <Link
          to={`/providers/${p.id}`}
          className="inline-flex items-center justify-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold transition"
        >
          الملف الشخصي
        </Link>
      </footer>
    </article>);

}