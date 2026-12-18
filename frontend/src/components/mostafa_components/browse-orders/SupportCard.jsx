/*
 * المكون (Component): SupportCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /browse-orders
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { LuHeadset, LuMessageSquare, LuPhone } from "react-icons/lu";


const SupportCard = () => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-5">
      <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200 mb-1">
        <LuHeadset className="text-[#00658f] dark:text-sky-400 text-lg" />
        محتاج مساعدة؟
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
        فريق الدعم المخصص للشركاء متاح لمساعدتك فورا.
      </p>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="flex items-center justify-center gap-1.5 bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 text-xs font-semibold py-2.5 rounded-xl cursor-pointer"
        >
          <LuMessageSquare />
          محادثة الدعم
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-1.5 bg-[#F0F3FF] dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold py-2.5 rounded-xl cursor-pointer"
        >
          <LuPhone />
          الاتصال الهاتفي
        </button>
      </div>
    </div>);

};

export default SupportCard;