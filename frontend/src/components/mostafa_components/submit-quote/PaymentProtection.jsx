/*
 * المكون (Component): PaymentProtection
 * الوصف (Purpose): يوضح حماية الدفع والضمان المرتبطين بعرض السعر قبل إرساله.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { LuGavel, LuCircleCheck } from "react-icons/lu";

const points = [
"لا داعي للقلق بشأن تحصيل الأموال نقدا",
"فريق وساطة وحل نزاعات محلي متواجد 24/7",
"تحويل بنكي فوري بعد الإنجاز"];



const PaymentProtection = () => {
  return (
    <div className="bg-[#F0F3FF] dark:bg-slate-900 rounded-3xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#00658f] dark:bg-[#0077a8] text-white flex items-center justify-center text-xl">
          <LuGavel />
        </div>
        <div>
          <div className="font-bold text-slate-800 dark:text-slate-200">حماية الدفع المضمون</div>
          <div className="text-[11px] text-[#00658f] dark:text-sky-400">ضمان حقوق الحرفي والعميل</div>
        </div>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-7 mb-3">
        يدفع العميل المبلغ مسبقا في محفظة الضمان الآمنة للمنصة قبل حضورك. تستلم
        مستحقاتك في حسابك البنكي مباشرة فور انتهاء العمل وتأكيد الرضا دون أي تأخير.
      </p>

      <ul className="flex flex-col gap-2">
        {points.map((p) =>
        <li key={p} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
            <LuCircleCheck className="text-orange-500 shrink-0" />
            {p}
          </li>
        )}
      </ul>
    </div>);

};

export default PaymentProtection;