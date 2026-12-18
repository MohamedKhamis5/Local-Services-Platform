/*
 * المكون (Component): SubmitBar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: SubmitBar(onDraft,onSend,error)؛ تفاعلات: onClick.
 */
import { LuShieldCheck, LuSend } from "react-icons/lu";


const SubmitBar = ({ onDraft, onSend, error }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-5">
      {error &&
      <p className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 rounded-xl px-3.5 py-2.5 mb-4">
          {error}
        </p>
      }

      <div className="flex flex-wrap justify-between items-center gap-4">
        <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
          <LuShieldCheck className="text-[#00658f] dark:text-sky-400" />
          عرضك ملزم فقط بعد قبول العميل واعتماد الزيارة رسميا
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onDraft}
            className="bg-[#F0F3FF] dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold px-5 py-3 rounded-xl cursor-pointer hover:bg-sky-100 dark:hover:bg-sky-500/25"
          >
            حفظ كمسودة
          </button>
          <button
            type="button"
            onClick={onSend}
            className="flex items-center gap-2 bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold px-6 py-3 rounded-xl cursor-pointer"
          >
            <LuSend />
            إرسال عرض السعر للعميل الآن
          </button>
        </div>
      </div>
    </div>);

};

export default SubmitBar;