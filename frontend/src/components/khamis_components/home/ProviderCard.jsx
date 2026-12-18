/*
 * المكون (Component): ProviderCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): props: ProviderCard(provider)؛ مكونات: ProviderAvatar, ComingSoonButton.
 */
import { Link } from "react-router-dom";
import { MdVerified } from "react-icons/md";
import { LuBriefcase, LuMessageCircle, LuMapPin, LuClock3 } from "react-icons/lu";
import { FaStar } from "react-icons/fa6";
import ProviderAvatar from "../shared/ProviderAvatar";
import ComingSoonButton from "../../common/ComingSoonButton";
import { formatMoney } from "../../../config/locale";
import { categoryLabel } from "../../../config/categories";


export default function ProviderCard({ provider: p }) {
  const area = [p.city, p.district].filter(Boolean).join(" - ");
  return (
    <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-shadow p-6 flex flex-col gap-5 text-right">
      <div className="flex items-start gap-4">
        <div className="relative">
          <ProviderAvatar name={p.name} src={p.avatar} />
          {p.verified &&
          <span className="absolute -bottom-1.5 -left-1.5 bg-white dark:bg-slate-900 rounded-full p-0.5" title="معتمد ومفحوص">
              <MdVerified className="text-[#006591] dark:text-sky-400 text-xl" />
            </span>
          }
        </div>
        <div className="flex-1 min-w-0">
          <Link to={`/providers/${p.id}`} className="block text-lg font-extrabold text-slate-900 dark:text-slate-100 hover:text-[#006591] dark:hover:text-sky-300 truncate">
            {p.name}
          </Link>
          <p className="text-sm text-[#006591] dark:text-sky-400 font-semibold truncate">
            {p.category ? categoryLabel(p.category) : p.headline}
          </p>
          <div className="flex items-center gap-1.5 mt-1.5 text-sm">
            <FaStar className="text-amber-400" />
            {p.rating ?
            <>
                <b className="text-slate-900 dark:text-slate-100">{p.rating.toFixed(1)}</b>
                <span className="text-slate-600 dark:text-slate-400 text-xs">({p.reviewsCount} تقييم)</span>
              </> :

            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">مهني جديد</span>
            }
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-600 dark:text-slate-300">
          <LuBriefcase className="text-[#006591] dark:text-sky-400 shrink-0" />
          <span><b className="text-slate-900 dark:text-slate-100">{p.completedJobs}</b> طلب منجز</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-600 dark:text-slate-300">
          <LuClock3 className="text-[#006591] dark:text-sky-400 shrink-0" />
          <span>{p.experienceYears ? <><b className="text-slate-900 dark:text-slate-100">{p.experienceYears}</b> سنوات خبرة</> : "خبرة موثقة"}</span>
        </div>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 min-h-[2.75rem]">
        {p.bio || p.headline}
      </p>

      {area &&
      <p className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          <LuMapPin className="text-slate-500 dark:text-slate-400" /> {area}
        </p>
      }

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
        <div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">يبدأ من</p>
          <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {p.startingPrice ? formatMoney(p.startingPrice) : "حسب المعاينة"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ComingSoonButton
            message="المحادثة قريبًا"
            aria-label="مراسلة المهني"
            className="w-11 h-11 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer"
          >
            <LuMessageCircle className="text-lg" />
          </ComingSoonButton>
          <Link
            to={`/providers/${p.id}`}
            className="px-5 h-11 rounded-2xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold flex items-center whitespace-nowrap transition"
          >
            طلب حجز فوري
          </Link>
        </div>
      </div>
    </article>);

}