/*
 * المكون (Component): FixedServiceCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /manage-services
 * نقاط مهمة للشرح (Key Notes): props: FixedServiceCard(service,categoryName,currency,onToggle,onEdit,onDelete)؛ تفاعلات: onClick.
 */
import {
  LuShieldCheck,
  LuClock,
  LuClipboardCheck,
  LuCheck,
  LuCirclePause,
  LuPencil,
  LuTrash2 } from
"react-icons/lu";


const Toggle = ({ on, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer"
    >
      {on ? "نشط" : "متوقف"}
      <span
        className={
        "w-11 h-6 rounded-full p-0.5 flex transition-colors " + (
        on ? "bg-sky-500 justify-end" : "bg-slate-200 dark:bg-slate-700 justify-start")
        }
      >
        <span className="w-5 h-5 rounded-full bg-white dark:bg-slate-900 shadow"></span>
      </span>
    </button>);

};


const Info = ({ icon, label, value }) => {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      <div className="text-[11px] text-slate-600 dark:text-slate-400">{label}</div>
      <div className="text-xs font-bold text-slate-700 dark:text-slate-300">{value}</div>
    </div>);

};


const FixedServiceCard = ({ service, categoryName, currency, onToggle, onEdit, onDelete }) => {
  const on = service.active;

  return (
    <div className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 sm:p-6 flex flex-col">
      <div className="flex justify-between items-start gap-3 mb-3">
        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 px-2.5 py-1 rounded-full">
            {categoryName}
          </span>
          {on ?
          <span className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-full">
              <LuShieldCheck />
              ضمان {service.warranty} يوما
            </span> :

          <span className="flex items-center gap-1 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 px-2.5 py-1 rounded-full">
              <LuCirclePause />
              متوقفة مؤقتا
            </span>
          }
        </div>
        <Toggle on={on} onClick={() => onToggle(service.id)} />
      </div>

      <h3 className="text-xl font-bold text-[#111C2D] dark:text-slate-100 mb-2 break-words">{service.title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 break-words">{service.description}</p>

      <div className="grid grid-cols-3 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl py-3 mb-4">
        <Info
          icon={<LuClock className="text-sky-600 dark:text-sky-400" />}
          label="المدة المقدرة"
          value={service.duration + " دقيقة"}
        />
        <Info
          icon={<LuClipboardCheck className="text-orange-500" />}
          label="الحجوزات"
          value={service.bookings + " طلب منجز"}
        />
        <Info
          icon={<LuShieldCheck className="text-emerald-600 dark:text-emerald-400" />}
          label="فترة الضمان"
          value={service.warranty + " يوما"}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[11px] mb-5">
        <span className="text-slate-600 dark:text-slate-400">تشمل الخدمة:</span>
        {service.includes.map((item) =>
        <span
          key={item}
          className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-full"
        >
            <LuCheck className="text-[#00658f] dark:text-sky-400" />
            {item}
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mt-auto">
        <div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">السعر الثابت للخدمة</div>
          <span className="text-3xl font-extrabold text-orange-700 dark:text-orange-500">{service.price}</span>{" "}
          <span className="text-xs text-slate-600 dark:text-slate-400">{currency}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(service)}
            title="تعديل"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <LuPencil />
          </button>
          <button
            type="button"
            onClick={() => onDelete(service)}
            title="حذف"
            className="w-9 h-9 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/20 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 flex items-center justify-center cursor-pointer"
          >
            <LuTrash2 />
          </button>
          <button
            type="button"
            disabled={!on}
            className={
            "text-xs font-semibold px-4 py-2 rounded-xl " + (
            on ? "bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 cursor-pointer" : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400")
            }
          >
            {on ? "عرض في المتجر" : "غير متاح للعملاء"}
          </button>
        </div>
      </div>
    </div>);

};

export default FixedServiceCard;