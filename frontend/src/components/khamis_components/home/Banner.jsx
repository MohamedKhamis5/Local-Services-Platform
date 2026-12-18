/*
 * المكون (Component): Banner
 * الوصف (Purpose): يعرض بانر الصفحة الرئيسية وحقل البحث للوصول إلى الخدمات.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): props: Banner(stats,loading)؛ مكونات: SearchBar.
 */
import { MdVerified, MdOutlineVerifiedUser } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import SearchBar from "./SearchBar";

const num = (n) => Number(n).toLocaleString("ar-EG");


const Banner = ({ stats, loading }) => {
  const indicators = [
  {
    icon: <FaUserFriends className="text-[#006591] dark:text-sky-400" size={18} />,
    value: stats?.providers ? `+${num(stats.providers)}` : null,
    text: "مهني معتمد ومفحوص"
  },
  {
    icon: <FaStar color="#FD761A" size={18} />,
    value: stats?.satisfaction != null ? `${num(stats.satisfaction)}%` : null,
    text: "معدل رضا العملاء"
  },
  {
    icon: <MdOutlineVerifiedUser className="text-[#006591] dark:text-sky-400" size={18} />,
    value: "ضمان مهارتي",
    text: "لمدة 30 يومًا على العمل"
  }];


  return (
    <section className="bg-[#F0F3FF] dark:bg-slate-900/50 w-full px-3 sm:px-4 py-8 sm:py-10 lg:py-16">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6 lg:gap-10">
        <div className="inline-flex max-w-full gap-2 items-start sm:items-center px-3 sm:px-4 py-2 bg-white dark:bg-slate-900 rounded-2xl sm:rounded-full shadow-sm text-[11px] lg:text-sm">
          <MdVerified color="#FD761A" size={16} className="shrink-0 mt-0.5 sm:mt-0" />
          <p className="min-w-0 text-center text-[#006591] dark:text-sky-400 font-semibold leading-relaxed">المنصة الأولى المعتمدة لخدمات الصيانة والمهن المنزلية في مصر</p>
        </div>

        <h1 className="text-center font-extrabold leading-tight text-3xl sm:text-4xl lg:text-5xl">
          <span className="block text-[#111C2D] dark:text-slate-100 mb-2 lg:mb-4">أفضل الحرفيين والمهنيين في مدينتك..</span>
          <span className="block text-[#006591] dark:text-sky-400">بضغطة زر واحدة</span>
        </h1>

        <p className="text-[#3E4850] dark:text-slate-400 font-medium text-sm lg:text-lg text-center max-w-3xl leading-relaxed">
          احجز خدمات الصيانة المنزلية، السباكة، الكهرباء، والنجارة مع ضمان الجودة وسرعة الإنجاز والأسعار
          الشفافة عبر مهنيين معتمدين في القاهرة والجيزة والإسكندرية ودمياط.
        </p>

        <SearchBar />

        <ul className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 lg:gap-10">
          {indicators.map((it) =>
          <li key={it.text} className="flex gap-2 items-center">
              {it.icon}
              {it.value ?
            <span className="text-[#111C2D] dark:text-slate-100 text-base font-extrabold">{it.value}</span> :

            loading && <span className="w-10 h-4 rounded bg-slate-200 dark:bg-slate-700 animate-pulse" aria-hidden="true" />
            }
              <span className="text-[#3E4850] dark:text-slate-400 text-sm">{it.text}</span>
            </li>
          )}
        </ul>
      </div>
    </section>);

};

export default Banner;