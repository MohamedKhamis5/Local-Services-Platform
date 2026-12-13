import { useState } from "react";
import {
  LuWallet,
  LuCalendar,
  LuMapPin,
  LuPlus,
  LuNavigation,
} from "react-icons/lu";

const budgetPresets = [
  { label: "أقل من 100 ج.م", value: "80" },
  { label: "100 - 250 ج.م", value: "180" },
  { label: "250 - 500 ج.م", value: "350" },
  { label: "معاينة أولاً", value: "معاينة أولاً" },
];

const timeSlots = [
  { key: "صباحاً (8 ص - 12 م)", title: "صباحاً", sub: "8 ص - 12 م", urgent: false },
  { key: "ظهراً (12 م - 4 م)", title: "ظهراً", sub: "12 م - 4 م", urgent: false },
  { key: "مساءً (4 م - 9 م)", title: "مساءً", sub: "4 م - 9 م", urgent: false },
  {
    key: "عاجل / طارئ (وصول خلال 60 د)",
    title: "عاجل / طارئ",
    sub: "وصول خلال 60 د",
    urgent: true,
  },
];

const Step3BudgetScheduleLocation = ({
  budget,
  setBudget,
  date,
  setDate,
  timeSlot,
  setTimeSlot,
  setIsUrgent,
  location,
  setLocation,
  userCity,
}) => {
  const [addressMode, setAddressMode] = useState("home");
  const [customAddress, setCustomAddress] = useState("");

  const homeAddress = userCity
    ? `${userCity} - العنوان الرئيسي`
    : "المنزل الرئيسي - العنوان الافتراضي";

  const handleSelectTime = (slot) => {
    setTimeSlot(slot.key);
    setIsUrgent(slot.urgent);
  };

  const handleSelectHome = () => {
    setAddressMode("home");
    setLocation(homeAddress);
  };

  const handleSelectCustom = () => {
    setAddressMode("custom");
    setLocation(customAddress || "عنوان إضافي");
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-6"
    >
      {/* شريط عنوان الخطوة */}
      <div className="bg-slate-50/90 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5">
        <span className="w-8 h-8 rounded-full bg-[#025988] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
          3
        </span>
        <div className="text-right">
          <h2 className="text-base font-extrabold text-slate-900">
            الميزانية والجدول الزمني والموقع
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            حدد السعر التقديري المناسب وموعد ومكان الزيارة
          </p>
        </div>
      </div>

      {/* الميزانية المتوقعة */}
      <div className="text-right">
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs sm:text-sm font-bold text-slate-800">
            الميزانية المتوقعة للعمل (ج.م)
          </label>
          <span className="text-[11px] font-bold text-amber-600">
            قابلة للتفاوض مع الفني
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
          {budgetPresets.map((preset) => {
            const active = budget === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setBudget(preset.value)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  active
                    ? "bg-[#025988] text-white border-[#025988] shadow-xs"
                    : "bg-slate-50/70 text-slate-700 border-slate-200 hover:bg-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <input
            type="text"
            required
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="أو أدخل ميزانية تقديرية محددة (مثال: 180)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/40 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0284c7] transition"
          />
          <LuWallet className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500 text-base pointer-events-none" />
        </div>
      </div>

      {/* التاريخ والفترة الزمنية */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right">
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
            تاريخ الزيارة المفضل
          </label>
          <div className="relative">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/40 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-[#0284c7] transition"
            />
            <LuCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500 text-base pointer-events-none" />
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
            الفترة الزمنية المفضلة
          </label>
          <div className="grid grid-cols-2 gap-2">
            {timeSlots.map((slot) => {
              const selected = timeSlot === slot.key;
              return (
                <button
                  key={slot.key}
                  type="button"
                  onClick={() => handleSelectTime(slot)}
                  className={`p-2.5 rounded-xl border text-right transition cursor-pointer flex items-center justify-between gap-2 ${
                    selected
                      ? slot.urgent
                        ? "bg-orange-50 border-orange-400 text-orange-800"
                        : "bg-sky-50/80 border-[#0284c7] text-[#025988]"
                      : slot.urgent
                      ? "bg-orange-50/40 border-orange-200/70 text-orange-700 hover:bg-orange-50"
                      : "bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="text-xs font-extrabold">{slot.title}</div>
                    <div className="text-[10px] opacity-75">{slot.sub}</div>
                  </div>
                  <span
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                      selected
                        ? slot.urgent
                          ? "border-orange-500"
                          : "border-[#0284c7]"
                        : "border-slate-300"
                    }`}
                  >
                    {selected && (
                      <span
                        className={`w-2 h-2 rounded-full ${
                          slot.urgent ? "bg-orange-500" : "bg-[#0284c7]"
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* موقع تقديم الخدمة والعنوان */}
      <div className="text-right">
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs sm:text-sm font-bold text-slate-800">
            موقع تقديم الخدمة والعنوان
          </label>
          <button
            type="button"
            onClick={handleSelectCustom}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0284c7] hover:underline cursor-pointer"
          >
            <LuPlus className="text-sm" />
            <span>إضافة عنوان جديد</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          {/* العنوان الرئيسي */}
          <button
            type="button"
            onClick={handleSelectHome}
            className={`p-3.5 rounded-2xl border text-right transition cursor-pointer flex items-start justify-between gap-2 ${
              addressMode === "home"
                ? "bg-sky-50/70 border-2 border-[#0284c7]"
                : "bg-slate-50/60 border-slate-200 hover:bg-white"
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                  المنزل الرئيسي
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sky-100 text-[#025988] text-[10px] font-bold">
                  افتراضي
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{homeAddress}</p>
            </div>
            <span
              className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                addressMode === "home" ? "border-[#0284c7]" : "border-slate-300"
              }`}
            >
              {addressMode === "home" && (
                <span className="w-2 h-2 rounded-full bg-[#0284c7]" />
              )}
            </span>
          </button>

          {/* عنوان آخر / مخصص */}
          <button
            type="button"
            onClick={handleSelectCustom}
            className={`p-3.5 rounded-2xl border text-right transition cursor-pointer flex items-start justify-between gap-2 ${
              addressMode === "custom"
                ? "bg-sky-50/70 border-2 border-[#0284c7]"
                : "bg-slate-50/60 border-slate-200 hover:bg-white"
            }`}
          >
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                عنوان آخر / مقر العمل
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {customAddress || "اضغط لإدخال الحي واسم الشارع بالتفصيل"}
              </p>
            </div>
            <span
              className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                addressMode === "custom" ? "border-[#0284c7]" : "border-slate-300"
              }`}
            >
              {addressMode === "custom" && (
                <span className="w-2 h-2 rounded-full bg-[#0284c7]" />
              )}
            </span>
          </button>
        </div>

        {addressMode === "custom" && (
          <input
            type="text"
            required
            value={customAddress}
            onChange={(e) => {
              setCustomAddress(e.target.value);
              setLocation(e.target.value);
            }}
            placeholder="اكتب المدينة، الحي، واسم الشارع..."
            className="w-full px-4 py-2.5 mb-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#0284c7]"
          />
        )}

        {/* معاينة الموقع على الخريطة */}
        <div className="relative h-32 rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-l from-sky-100/70 via-slate-100 to-emerald-50/70 flex items-center justify-center">
          <div className="flex flex-col items-center gap-1 text-center px-4">
            <div className="w-9 h-9 rounded-full bg-[#025988] text-white flex items-center justify-center shadow-md">
              <LuMapPin className="text-lg" />
            </div>
            <span className="text-xs font-bold text-slate-800">
              {location || homeAddress}
            </span>
          </div>

          <span className="absolute bottom-2.5 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/90 text-[11px] font-semibold text-slate-600 shadow-2xs">
            <LuNavigation className="text-orange-500 text-xs" />
            <span>تحديد الموقع تلقائياً في نطاق منطقتك</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Step3BudgetScheduleLocation;