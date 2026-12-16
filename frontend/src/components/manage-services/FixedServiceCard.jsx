import {
  LuShieldCheck,
  LuClock,
  LuClipboardCheck,
  LuCheck,
  LuCirclePause,
  LuPencil,
  LuTrash2,
} from "react-icons/lu";

// زرار التشغيل والإيقاف
const Toggle = ({ on, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 text-xs text-slate-500 cursor-pointer"
    >
      {on ? "نشط" : "متوقف"}
      <span
        className={
          "w-11 h-6 rounded-full p-0.5 flex transition-colors " +
          (on ? "bg-sky-500 justify-end" : "bg-slate-200 justify-start")
        }
      >
        <span className="w-5 h-5 rounded-full bg-white shadow"></span>
      </span>
    </button>
  );
};

// مربع صغير (المدة / الحجوزات / الضمان)
const Info = ({ icon, label, value }) => {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className="text-xs font-bold text-slate-700">{value}</div>
    </div>
  );
};

// كارت الخدمة الثابتة
const FixedServiceCard = ({
  service,
  categoryName,
  currency,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const on = service.active;

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col">
      <div className="flex justify-between items-start gap-3 mb-3">
        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="bg-sky-100 text-[#00658f] px-2.5 py-1 rounded-full">
            {categoryName}
          </span>
          {on ? (
            <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
              <LuShieldCheck />
              ضمان {service.warranty} يوما
            </span>
          ) : (
            <span className="flex items-center gap-1 bg-red-50 text-red-600 px-2.5 py-1 rounded-full">
              <LuCirclePause />
              متوقفة مؤقتا
            </span>
          )}
        </div>
        <Toggle on={on} onClick={() => onToggle(service.id)} />
      </div>

      <h3 className="text-xl font-bold text-[#111C2D] mb-2">{service.title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="grid grid-cols-3 bg-[#F0F3FF] rounded-xl py-3 mb-4">
        <Info
          icon={<LuClock className="text-sky-600" />}
          label="المدة المقدرة"
          value={service.duration + " دقيقة"}
        />
        <Info
          icon={<LuClipboardCheck className="text-orange-500" />}
          label="الحجوزات"
          value={service.bookings + " طلب منجز"}
        />
        <Info
          icon={<LuShieldCheck className="text-emerald-600" />}
          label="فترة الضمان"
          value={service.warranty + " يوما"}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] mb-5">
        <span className="text-slate-500">تشمل الخدمة:</span>
        {service.includes.map((item) => (
          <span
            key={item}
            className="flex items-center gap-1 bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full"
          >
            <LuCheck className="text-[#00658f]" />
            {item}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-end mt-auto">
        <div>
          <div className="text-[11px] text-slate-500">السعر الثابت للخدمة</div>
          <span className="text-3xl font-extrabold text-orange-500">
            {service.price}
          </span>{" "}
          <span className="text-xs text-slate-500">{currency}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(service)}
            title="تعديل"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <LuPencil />
          </button>
          <button
            type="button"
            onClick={() => onDelete(service)}
            title="حذف"
            className="w-9 h-9 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 flex items-center justify-center cursor-pointer"
          >
            <LuTrash2 />
          </button>
          <button
            type="button"
            disabled={!on}
            onClick={() =>
              window.location.assign("/providers/" + service.providerId)
            }
            className={
              "text-xs font-semibold px-4 py-2 rounded-xl " +
              (on
                ? "bg-sky-50 text-[#00658f] cursor-pointer"
                : "bg-slate-50 text-slate-400")
            }
          >
            {on ? "عرض في المتجر" : "غير متاح للعملاء"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FixedServiceCard;
