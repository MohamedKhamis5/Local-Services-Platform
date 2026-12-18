/*
 * المكون (Component): Cards
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): props: Cards(icon,iconBg,badge,badgeStyle,badgeDotColor,value,unit,…).
 */
const Cards = ({
  icon,
  iconBg = "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400",
  badge,
  badgeStyle = "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400",
  badgeDotColor,
  value,
  unit,
  unitStyle = "text-xs font-medium text-slate-600 dark:text-slate-400",
  title,
  footerIcon,
  footerText
}) => {
  return (
    <div
      dir="rtl"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
    >
      <div className="flex items-start justify-between mb-6">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${iconBg}`}
        >
          {icon}
        </div>

        {badge &&
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${badgeStyle}`}
        >
            {badgeDotColor &&
          <span className={`w-1.5 h-1.5 rounded-full ${badgeDotColor}`} />
          }
            {badge}
          </span>
        }
      </div>

      <div className="text-right">
        <div className="flex items-baseline gap-2 mb-1.5">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {value}
          </span>
          {unit && <span className={unitStyle}>{unit}</span>}
        </div>

        <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">{title}</h2>

        {footerText &&
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            {footerIcon && <span className="shrink-0">{footerIcon}</span>}
            <span>{footerText}</span>
          </div>
        }
      </div>
    </div>);

};

export default Cards;