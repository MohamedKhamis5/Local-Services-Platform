/*
 * المكون (Component): ServiceCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): props: ServiceCard(slug,Icon,color,title,overview,count,loading).
 */
import { Link } from "react-router-dom";


const ServiceCard = ({ slug, Icon, color, title, overview, count, loading }) => {
  return (
    <Link
      to={`/services/${slug}`}
      className="group bg-white dark:bg-slate-900 w-full h-full min-w-0 rounded-3xl p-4 sm:p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col justify-between text-right border border-slate-100 dark:border-slate-800"
    >
      <div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-2xl ${color}`}>
          <Icon />
        </div>
        <h3 className="text-lg font-bold text-[#0f172a] dark:text-slate-100 mb-2 group-hover:text-[#006591] dark:group-hover:text-sky-300">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">{overview}</p>
      </div>

      <div className="w-full py-2.5 px-4 rounded-full bg-[#eaf1ff] dark:bg-sky-500/10 text-[#0c6c8d] dark:text-sky-400 font-bold text-sm text-center">
        {loading ?
        <span className="inline-block w-20 h-3 rounded bg-sky-100 dark:bg-sky-500/15 animate-pulse align-middle" aria-hidden="true" /> :
        count ?
        `${Number(count).toLocaleString("ar-EG")} مهني متاح` :

        "اطلب الخدمة واستقبل العروض"
        }
      </div>
    </Link>);

};

export default ServiceCard;