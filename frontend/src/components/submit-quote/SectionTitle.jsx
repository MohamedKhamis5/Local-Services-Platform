// عنوان كل قسم في الفورم (الرقم + العنوان + الوصف)
const SectionTitle = ({ num, title, subtitle, children }) => {
  return (
    <div className="flex justify-between items-start gap-3 mb-5">
      <div className="flex items-start gap-3">
        <span className="w-8 h-8 rounded-lg bg-sky-100 text-[#00658f] font-bold flex items-center justify-center shrink-0">
          {num}
        </span>
        <div>
          <h2 className="text-lg font-bold text-[#111C2D]">{title}</h2>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
};

export default SectionTitle;
