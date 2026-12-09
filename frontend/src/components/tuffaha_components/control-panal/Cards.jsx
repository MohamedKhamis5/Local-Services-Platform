








// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش


// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش


// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش












const Cards = ({
  icon,
  iconBg = "bg-sky-50 text-sky-600",
  badge,
  badgeStyle = "bg-sky-50 text-sky-600",
  badgeDotColor,
  value,
  unit,
  unitStyle = "text-xs font-medium text-slate-500",
  title,
  footerIcon,
  footerText,
}) => {
  return (
    <div
      dir="rtl"
      className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
    >
      <div className="flex items-start justify-between mb-6">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${iconBg}`}
        >
          {icon}
        </div>

        {badge && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${badgeStyle}`}
          >
            {badgeDotColor && (
              <span className={`w-1.5 h-1.5 rounded-full ${badgeDotColor}`} />
            )}
            {badge}
          </span>
        )}
      </div>

      <div className="text-right">
        <div className="flex items-baseline gap-2 mb-1.5">
          <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {value}
          </span>
          {unit && <span className={unitStyle}>{unit}</span>}
        </div>

        <h3 className="text-sm font-bold text-slate-800 mb-2">{title}</h3>

        {footerText && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            {footerIcon && <span className="shrink-0">{footerIcon}</span>}
            <span>{footerText}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cards;
