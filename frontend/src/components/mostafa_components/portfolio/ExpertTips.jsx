/*
 * المكون (Component): ExpertTips
 * الوصف (Purpose): يعرض إرشادات لتحسين معرض أعمال المهني وطريقة تقديم مشاريعه.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { LuLightbulb, LuArrowLeft } from "react-icons/lu";


const ExpertTips = () => {
  return (
    <div className="bg-[#F0F3FF] dark:bg-slate-900 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-sky-500 text-white flex items-center justify-center text-xl shrink-0">
          <LuLightbulb />
        </div>
        <div>
          <h3 className="font-bold text-lg text-[#111C2D] dark:text-slate-100 mb-1">
            إرشادات خبراء «مهارتي» لتصدر نتائج البحث وجلب المزيد من العقود
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-7 max-w-3xl">
            احرص دائما على التقاط الصور بإضاءة واضحة دون فلاش منعكس، وتجنب تصوير
            خصوصيات المنازل أو الوجوه. توثيق العمل المهني بنظافة وترتيب يمنحك شارة
            «حرفي معتمد ومتقن» ويدرج ملفك تلقائيا في مقدمة الاقتراحات للعملاء في
            نطاق حيك السكني.
          </p>
        </div>
      </div>

      <button
        type="button"
        className="flex items-center gap-1 bg-white dark:bg-slate-900 text-[#00658f] dark:text-sky-400 text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm cursor-pointer shrink-0"
      >
        دليل التصوير الاحترافي
        <LuArrowLeft />
      </button>
    </div>);

};

export default ExpertTips;