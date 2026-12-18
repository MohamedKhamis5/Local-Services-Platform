/*
 * المكون (Component): SectionTitle
 * الوصف (Purpose): يعرض عنوانًا موحدًا لأقسام نموذج تقديم العرض مع علامته البصرية.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: SectionTitle(num,title,subtitle,children).
 */

const SectionTitle = ({ num, title, subtitle, children }) => {
  return (
    <div className="flex justify-between items-start gap-3 mb-5">
      <div className="flex items-start gap-3">
        <span className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 font-bold flex items-center justify-center shrink-0">
          {num}
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#111C2D] dark:text-slate-100">{title}</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>);

};

export default SectionTitle;