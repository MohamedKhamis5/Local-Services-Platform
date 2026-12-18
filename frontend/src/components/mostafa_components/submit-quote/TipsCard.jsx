/*
 * المكون (Component): TipsCard
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: TipsCard(budget,total,currency,chance).
 */
import { LuLightbulb } from "react-icons/lu";


const TipsCard = ({ budget, total, currency, chance }) => {
  const tips = [
  {
    title: "سعر منافس ومطابق لميزانية العميل",

    text: budget ?
    "ميزانية العميل " + budget + " " + currency +
    ". عرضك الحالي (" + total + " " + currency + ")" + (
    total <= budget ? " داخل الميزانية." : " أعلى من الميزانية المقترحة.") :
    "العميل طلب معاينة أولاً، وضّح تكلفة المعاينة وما يشمله السعر بعد الفحص."
  },
  {
    title: "الالتزام بموعد الحضور المحدد",
    text: "تأكيد توفرك في الموعد المطلوب يمنحك أولوية الظهور في قائمة العروض للعميل."
  },
  {
    title: "تفصيل ما يشمله السعر كتابيا",
    text: "ذكر جودة قطع الغيار وفحص ضغط الماء يزيل أي شكوك لدى العميل بوجود تكاليف مخفية."
  },
  {
    title: "تقديم ضمان صيانة ملموس",
    text: "العروض التي تشتمل على ضمان 30 يوما أو أكثر تحقق نسبة موافقة تفوق 85%."
  }];


  let label = "ضعيفة";
  if (chance >= 80) label = "ممتازة";else
  if (chance >= 60) label = "جيدة";

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 flex items-center justify-center text-xl">
          <LuLightbulb />
        </div>
        <div>
          <div className="font-bold text-slate-800 dark:text-slate-200">كيف تضمن قبول عرضك؟</div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">معايير اختيار العملاء في مهارتي</div>
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-5">
        {tips.map((t, i) =>
        <div key={t.title} className="flex gap-2">
            <span className="w-5 h-5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 text-[11px] font-bold flex items-center justify-center shrink-0">
              {i + 1}
            </span>
            <div>
              <div className="text-sm font-bold text-slate-800 dark:text-slate-200">{t.title}</div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{t.text}</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl p-3">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-600 dark:text-slate-300">فرصة قبول هذا العرض:</span>
          <span className="font-bold text-[#00658f] dark:text-sky-400">
            {label} ({chance}%)
          </span>
        </div>
        <div className="h-2 rounded-full bg-white dark:bg-slate-900 overflow-hidden">
          <div className="h-2 rounded-full bg-sky-500" style={{ width: chance + "%" }}></div>
        </div>
      </div>
    </div>);

};

export default TipsCard;