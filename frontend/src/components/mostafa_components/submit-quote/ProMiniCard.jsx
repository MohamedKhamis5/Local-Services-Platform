/*
 * المكون (Component): ProMiniCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: ProMiniCard(name,rating,jobs).
 */
import { FaStar } from "react-icons/fa";


const ProMiniCard = ({ name, rating, jobs }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 flex items-center gap-3">
      <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 font-bold text-lg flex items-center justify-center">
        {name.charAt(0)}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800 dark:text-slate-200">{name}</span>
          <span className="text-[10px] bg-sky-100 dark:bg-sky-500/15 text-[#00658f] dark:text-sky-400 px-2 py-0.5 rounded">فني معتمد</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
          التقييم: <FaStar className="text-amber-400" /> {rating} ({jobs} مهمة منجزة)
        </div>
        <button type="button" className="text-[11px] text-[#00658f] dark:text-sky-400 cursor-pointer">
          تعديل ملف الحرفي وسابقة الأعمال
        </button>
      </div>
    </div>);

};

export default ProMiniCard;