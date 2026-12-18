/*
 * المكون (Component): WarrantySection
 * الوصف (Purpose): يتيح تحديد مدة الضمان التي يتضمنها عرض السعر.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: WarrantySection(value,onChange)؛ مكونات: SectionTitle؛ تفاعلات: onClick.
 */
import { LuBadgeCheck, LuCheck } from "react-icons/lu";
import SectionTitle from "./SectionTitle";

const options = [
{
  days: 30,
  text: "ضمان قياسي لعدم تكرار نفس العطل بعد الإصلاح.",
  recommended: true
},
{
  days: 60,
  text: "ضمان موسع يطمّن العميل ويقوّي عرضك."
},
{
  days: 90,
  text: "ضمان ماسي شامل قطع الغيار والمصنعية بأعلى جودة معتمدة."
}];



const WarrantySection = ({ value, onChange }) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-6">
      <SectionTitle
        num="3"
        title="فترة الضمان المقدمة على الإصلاح"
        subtitle="العملاء يفضلون الحرفيين الذين يقدمون ضمانا كتابيا واضحا"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {options.map((o) => {
          const active = value === o.days;

          return (
            <button
              key={o.days}
              type="button"
              onClick={() => onChange("warranty", o.days)}
              className={
              "relative text-right rounded-2xl p-4 border-2 cursor-pointer " + (
              active ? "border-[#00658f] dark:border-sky-500 bg-sky-50 dark:bg-sky-500/10" : "border-transparent bg-[#F0F3FF] dark:bg-slate-800")
              }
            >
              {o.recommended &&
              <span className="absolute -top-2.5 left-3 bg-[#C2410C] text-white text-[10px] px-2 py-0.5 rounded-md">
                  الموصى به
                </span>
              }

              <div className="flex items-center gap-1.5 text-xl font-bold text-[#111C2D] dark:text-slate-100 mb-2">
                <LuBadgeCheck className={active ? "text-[#00658f] dark:text-sky-400" : "text-slate-500 dark:text-slate-400"} />
                {o.days} يوما
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">{o.text}</p>
              <div className={"flex items-center gap-1 text-[11px] " + (active ? "text-[#00658f] dark:text-sky-400" : "text-slate-600 dark:text-slate-400")}>
                {active && <LuCheck />}
                {active ? "محدد حاليا" : "اختيار هذا الضمان"}
              </div>
            </button>);

        })}
      </div>
    </div>);

};

export default WarrantySection;