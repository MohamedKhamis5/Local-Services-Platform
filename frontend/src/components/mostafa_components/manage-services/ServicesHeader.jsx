/*
 * المكون (Component): ServicesHeader
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /manage-services
 * نقاط مهمة للشرح (Key Notes): props: ServicesHeader(onAdd)؛ تفاعلات: onClick.
 */
import { LuShieldCheck, LuCirclePlus } from "react-icons/lu";


const ServicesHeader = ({ onAdd }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <span className="inline-flex items-center gap-1 text-[11px] bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 px-3 py-1 rounded-full mb-2">
          <LuShieldCheck />
          لوحة تحكم مزود الخدمة المعتمد
        </span>
        <h1 className="text-3xl font-extrabold text-[#111C2D] dark:text-slate-100 mb-2">
          إدارة باقات وخدمات الأسعار الثابتة
        </h1>
        <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
          قم بتحديد وإدارة خدماتك محددة السعر لتسمح لعملائك بحجز خدماتك الفورية
          بضغطة زر واحدة دون انتظار التسعير اليدوي.
        </p>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="flex items-center gap-2 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md cursor-pointer shrink-0"
      >
        <LuCirclePlus className="text-lg" />
        إضافة خدمة أو باقة جديدة
      </button>
    </div>);

};

export default ServicesHeader;