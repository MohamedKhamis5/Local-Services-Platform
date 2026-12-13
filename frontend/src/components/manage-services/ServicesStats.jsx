import { LuBriefcase, LuZap, LuBanknote } from "react-icons/lu";

// كارت إحصائية واحد
const StatCard = ({ title, value, unit, note, noteColor, icon }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex justify-between items-center">
      <div>
        <div className="text-xs text-slate-500 mb-2">{title}</div>
        <div>
          <span className="text-3xl font-extrabold text-[#111C2D]">{value}</span>{" "}
          {unit && <span className="text-xs text-slate-500">{unit}</span>}
        </div>
        <div className={"text-[11px] mt-1 " + noteColor}>{note}</div>
      </div>
      {icon}
    </div>
  );
};

// الأعمدة الصغيرة في كارت معدل القبول
const bars = [90, 60, 70, 50, 35];

// الأربع كروت اللي فوق
const ServicesStats = ({ stats, currency }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="الخدمات المفعلة"
        value={stats.active}
        note="باقات نشطة"
        noteColor="text-[#00658f]"
        icon={
          <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#00658f] flex items-center justify-center text-xl">
            <LuBriefcase />
          </div>
        }
      />

      <StatCard
        title="إجمالي الحجوزات المباشرة"
        value={stats.bookings}
        note="+18% هذا الشهر"
        noteColor="text-emerald-600"
        icon={
          <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center text-xl">
            <LuZap />
          </div>
        }
      />

      <StatCard
        title="إجمالي أرباح الخدمات الثابتة"
        value={stats.earnings.toLocaleString("en-US")}
        unit={currency}
        note="من الحجوزات المكتملة"
        noteColor="text-slate-400"
        icon={
          <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center text-xl">
            <LuBanknote />
          </div>
        }
      />

      <StatCard
        title="معدل قبول الحجوزات"
        value="98.4%"
        note="فوري"
        noteColor="text-emerald-600"
        icon={
          <div className="flex items-end gap-1 h-10">
            {bars.map((h, i) => (
              <span
                key={i}
                className="w-2 rounded-sm bg-sky-400"
                style={{ height: h + "%", opacity: 1 - i * 0.15 }}
              ></span>
            ))}
          </div>
        }
      />
    </div>
  );
};

export default ServicesStats;
