/*
 * المكون (Component): ScheduleSection
 * الوصف (Purpose): يتيح تحديد موعد تنفيذ العمل ومدته ضمن العرض المقدم.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: ScheduleSection(form,onChange,baseTime)؛ مكونات: SectionTitle؛ تفاعلات: onClick, onChange.
 */
import { LuClock, LuCircleCheck, LuZap, LuCalendar, LuTimer } from "react-icons/lu";
import SectionTitle from "./SectionTitle";


const shift = (time, minutes) => {
  const [h, m] = time.split(":").map(Number);
  const total = (h * 60 + m + minutes + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};


const label12 = (time) => {
  const [h, m] = time.split(":").map(Number);
  return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "ص" : "م"}`;
};


const buildSlots = (baseTime) => {
  const base = /^([01]\d|2[0-3]):[0-5]\d$/.test(baseTime || "") ? baseTime : "16:00";
  return [
  { key: "same", label: `في نفس موعد العميل (${label12(base)})`, time: base, icon: <LuClock /> },
  { key: "later", label: `بعد الموعد بنصف ساعة (${label12(shift(base, 30))})`, time: shift(base, 30), icon: <LuCircleCheck /> },
  { key: "early", label: `أبكر بساعة (${label12(shift(base, -60))})`, time: shift(base, -60), icon: <LuZap /> }];

};


const ScheduleSection = ({ form, onChange, baseTime }) => {
  const slots = buildSlots(baseTime);
  const pickSlot = (slot) => {
    onChange("slot", slot.key);
    onChange("time", slot.time);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-6">
      <SectionTitle
        num="2"
        title="موعد الحضور والمدة التقديرية"
        subtitle="الدقة في التوقيت من أهم معايير تقييمك كفني محترف"
      />

      <div className="text-sm text-slate-700 dark:text-slate-300 mb-2">خيارات سريعة للموعد:</div>
      <div className="flex flex-wrap gap-2 mb-5">
        {slots.map((s) =>
        <button
          key={s.key}
          type="button"
          onClick={() => pickSlot(s)}
          className={
          "flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer " + (
          form.slot === s.key ? "bg-[#00658f] dark:bg-[#0077a8] text-white" : "bg-[#F0F3FF] dark:bg-slate-800 text-slate-700 dark:text-slate-300")
          }
        >
            {s.icon}
            {s.label}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5">
            موعد وتاريخ الزيارة الدقيق
          </label>
          <div className="flex items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3">
            <LuCalendar className="text-slate-500 dark:text-slate-400" />
            <input aria-label="موعد وتاريخ الزيارة الدقيق"
            type="time"
            value={form.time}
            onChange={(e) => {
              onChange("time", e.target.value);
              onChange("slot", "");
            }}
            className="bg-transparent outline-none w-full font-semibold"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5">
            الوقت المتوقع لإنهاء العمل
          </label>
          <div className="flex items-center gap-2 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3">
            <LuTimer className="text-slate-500 dark:text-slate-400" />
            <select aria-label="الوقت المتوقع لإنهاء العمل"
            value={form.duration}
            onChange={(e) => onChange("duration", e.target.value)}
            className="bg-transparent outline-none w-full cursor-pointer"
            >
              <option value="30">30 دقيقة</option>
              <option value="45">45 دقيقة (الموصى به لهذه المشكلة)</option>
              <option value="60">ساعة</option>
              <option value="120">ساعتين</option>
              <option value="240">نصف يوم</option>
            </select>
          </div>
        </div>
      </div>
    </div>);

};

export default ScheduleSection;