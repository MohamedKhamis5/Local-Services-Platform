const ServiceCard = ({ logo, title, overview, count }) => {
  return (
    <div className="bg-white w-full h-full rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between text-right border border-slate-100">
      <div>
        <div className="w-16 h-16 rounded-2xl bg-[#e3ecff] flex items-center justify-center mb-5">
          <img src={logo} alt={title} className="w-8 h-8 object-contain" />
        </div>

        <h3 className="text-xl font-bold text-[#0f172a] mb-3">{title}</h3>

        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          {overview}
        </p>
      </div>

      <div className="w-full py-2.5 px-4 rounded-full bg-[#eaf1ff] text-[#0c6c8d] font-bold text-sm text-center">
        +{count} مهني متاح
      </div>
    </div>
  );
};

export default ServiceCard;
