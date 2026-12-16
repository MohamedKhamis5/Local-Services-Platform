import {
  LuSparkles,
  LuImagePlus,
  LuShare2,
  LuCircleCheckBig,
  LuImages,
  LuEye,
  LuBadgeCheck,
} from "react-icons/lu";

// كارت إحصائية صغير
const Stat = ({ icon, value, label }) => {
  return (
    <div className="bg-white rounded-2xl p-4 flex items-center gap-3">
      {icon}
      <div>
        <div className="text-2xl font-extrabold text-[#111C2D]">{value}</div>
        <div className="text-[11px] text-slate-500">{label}</div>
      </div>
    </div>
  );
};

const iconBox =
  "w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0";

// الجزء اللي فوق: العنوان + الأزرار + الإحصائيات
const PortfolioHero = ({ stats, onShare }) => {
  return (
    <div className="rounded-3xl p-8 bg-gradient-to-bl from-sky-100 via-[#F0F3FF] to-orange-50">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] bg-white/70 text-[#00658f] px-3 py-1 rounded-full mb-2">
            <LuSparkles />
            واجهة الاحتراف وإثبات الجدارة الميدانية
          </span>
          <h1 className="text-3xl font-extrabold text-[#111C2D] mb-2">
            معرض الأعمال السابقة والمشاريع المنجزة
          </h1>
          <p className="text-slate-600 max-w-2xl">
            اعرض صور أعمالك وتفاصيلها ليتمكن العملاء من اختيار الخدمة المناسبة.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#upload"
            className="flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md"
          >
            <LuImagePlus />
            إضافة مشروع / صور جديدة
          </a>
          <button
            type="button"
            onClick={onShare}
            title="مشاركة المعرض"
            className="w-11 h-11 rounded-xl bg-white text-slate-600 flex items-center justify-center cursor-pointer hover:bg-slate-50"
          >
            <LuShare2 />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat
          icon={
            <div className={iconBox + " bg-sky-50 text-[#00658f]"}>
              <LuCircleCheckBig />
            </div>
          }
          value={stats.projects}
          label="مشروع منشور"
        />
        <Stat
          icon={
            <div className={iconBox + " bg-sky-50 text-[#00658f]"}>
              <LuImages />
            </div>
          }
          value={stats.images}
          label="صورة"
        />
        <Stat
          icon={
            <div className={iconBox + " bg-orange-50 text-orange-500"}>
              <LuEye />
            </div>
          }
          value={stats.views.toLocaleString("en-US")}
          label="تصنيفات الأعمال"
        />
        <Stat
          icon={
            <div className={iconBox + " bg-amber-50 text-amber-600"}>
              <LuBadgeCheck />
            </div>
          }
          value={stats.beforeAfter + "%"}
          label="توثيق قبل / بعد"
        />
      </div>
    </div>
  );
};

export default PortfolioHero;
