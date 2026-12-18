/*
 * المكون (Component): SmartTip
 * الوصف (Purpose): يعرض نصيحة موجزة لمساعدة المهني على إدارة خدماته.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /manage-services
 * نقاط مهمة للشرح (Key Notes): props: SmartTip(onApply)؛ تفاعلات: onClick.
 */
import { LuLightbulb } from "react-icons/lu";


const SmartTip = ({ onApply }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 rounded-2xl p-6 bg-gradient-to-l from-sky-100 dark:from-sky-500/15 via-sky-50 dark:via-sky-500/10 to-orange-100 dark:to-orange-500/15">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#C2410C] text-white flex items-center justify-center text-xl shrink-0">
          <LuLightbulb />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-bold text-lg text-[#111C2D] dark:text-slate-100">
              نصيحة: ضمان 30 يومًا يزيد ثقة العميل
            </h2>
            <span className="text-[10px] bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded-full">
              توصية المنصة
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            العملاء يفضلون الباقات التي تحتوي على ضمان صيانة 30 يوما وتفاصيل دقيقة
            لما تشمله الخدمة. التطبيق يرفع ضمان أي خدمة أقل من 30 يومًا إلى 30.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onApply}
        className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 shrink-0"
      >
        تطبيق المقترحات التلقائية
      </button>
    </div>);

};

export default SmartTip;