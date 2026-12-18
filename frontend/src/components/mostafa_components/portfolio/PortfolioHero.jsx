/*
 * المكون (Component): PortfolioHero
 * الوصف (Purpose): يعرض مقدمة معرض الأعمال ومعلوماته وإجراء إضافة مشروع.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): props: PortfolioHero(stats,onShare)؛ تفاعلات: onClick.
 */
import {
  LuSparkles,
  LuImagePlus,
  LuShare2,
  LuCircleCheckBig,
  LuImages,
  LuEye,
  LuBadgeCheck } from
"react-icons/lu";


const Stat = ({ icon, value, label }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex items-center gap-3">
      {icon}
      <div>
        <div className="text-2xl font-extrabold text-[#111C2D] dark:text-slate-100">{value}</div>
        <div className="text-[11px] text-slate-600 dark:text-slate-400">{label}</div>
      </div>
    </div>);

};

const iconBox = "w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0";


const PortfolioHero = ({ stats, onShare }) => {
  return (
    <div className="min-w-0 rounded-3xl p-4 sm:p-8 bg-gradient-to-bl from-sky-100 dark:from-sky-500/15 via-[#F0F3FF] dark:via-slate-900 to-orange-50 dark:to-orange-500/10">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6 sm:mb-8">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1 text-[11px] bg-white/70 dark:bg-slate-900/70 text-[#00658f] dark:text-sky-400 px-3 py-1 rounded-full mb-2">
            <LuSparkles />
            واجهة الاحتراف وإثبات الجدارة الميدانية
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] dark:text-slate-100 mb-2 break-words">
            معرض الأعمال السابقة والمشاريع المنجزة
          </h1>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
            توثيق تفاصيل أعمالك قبل وبعد التنفيذ يعزز مصداقيتك المباشرة ويرفع
            معدل قبول عروض أسعارك لدى العملاء الجدد بنسبة{" "}
            <b className="text-orange-700 dark:text-orange-500">75%</b> وفق إحصائيات منصة مهارتي.
          </p>
        </div>

        <div className="flex w-full md:w-auto flex-wrap items-center gap-2">
          <a
            href="#upload"
            className="flex min-h-11 flex-1 md:flex-none items-center justify-center gap-2 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm px-3 sm:px-5 py-3 rounded-xl shadow-md"
          >
            <LuImagePlus />
            إضافة مشروع / صور جديدة
          </a>
          <button
            type="button"
            onClick={onShare}
            aria-label="نسخ رابط المعرض"
            title="مشاركة المعرض"
            className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <LuShare2 />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat
          icon={<div className={iconBox + " bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400"}><LuCircleCheckBig /></div>}
          value={stats.projects}
          label="مشروعا معتمدا"
        />
        <Stat
          icon={<div className={iconBox + " bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400"}><LuImages /></div>}
          value={stats.images}
          label="صورة عالية الدقة"
        />
        <Stat
          icon={<div className={iconBox + " bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-500"}><LuEye /></div>}
          value={stats.views.toLocaleString("en-US")}
          label="مشاهدة هذا الشهر"
        />
        <Stat
          icon={<div className={iconBox + " bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400"}><LuBadgeCheck /></div>}
          value={stats.beforeAfter + "%"}
          label="توثيق قبل / بعد"
        />
      </div>
    </div>);

};

export default PortfolioHero;