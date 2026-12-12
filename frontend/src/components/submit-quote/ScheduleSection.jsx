import { LuClock, LuCircleCheck, LuZap, LuCalendar, LuTimer } from "react-icons/lu";
import SectionTitle from "./SectionTitle";

// اختيارات الموعد السريعة
const slots = [
  { key: "same", label: "في نفس موعد العميل (غدا 04:00 م)", time: "16:00", icon: <LuClock /> },
  { key: "later", label: "بعد الموعد بنصف ساعة (غدا 04:30 م)", time: "16:30", icon: <LuCircleCheck /> },
  { key: "early", label: "أبكر بساعة (غدا 03:00 م)", time: "15:00", icon: <LuZap /> },
];

// القسم 2: موعد الحضور
const ScheduleSection = ({ form, onChange }) => {
  const pickSlot = (slot) => {
    onChange("slot", slot.key);
    onChange("time", slot.time);
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">
      <SectionTitle
        num="2"
        title="موعد الحضور والمدة التقديرية"
        subtitle="الدقة في التوقيت من أهم معايير تقييمك كفني محترف"
      />

      <div className="text-sm text-slate-700 mb-2">خيارات سريعة للموعد:</div>
      <div className="flex flex-wrap gap-2 mb-5">
        {slots.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => pickSlot(s)}
            className={
              "flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer " +
              (form.slot === s.key ? "bg-[#00658f] text-white" : "bg-[#F0F3FF] text-slate-700")
            }
          >
            {s.icon}
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-1.5">
            موعد وتاريخ الزيارة الدقيق
          </label>
          <div className="flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3">
            <LuCalendar className="text-slate-500" />
            <input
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
          <label className="block text-sm font-bold text-slate-800 mb-1.5">
            الوقت المتوقع لإنهاء العمل
          </label>
          <div className="flex items-center gap-2 bg-[#F0F3FF] rounded-xl px-4 py-3">
            <LuTimer className="text-slate-500" />
            <select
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
    </div>
  );
};

export default ScheduleSection;
