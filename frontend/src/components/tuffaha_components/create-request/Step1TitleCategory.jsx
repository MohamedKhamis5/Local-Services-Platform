import {
  LuWrench,
  LuZap,
  LuSnowflake,
  LuHammer,
  LuPaintbrush,
  LuPlug,
  LuSparkles,
} from "react-icons/lu";

export const serviceCategoriesList = [
  {
    key: "plumbing",
    title: "سباكة وصحية",
    subtitle: "تسريبات، خلاطات، سباكة",
    icon: <LuWrench className="text-xl" />,
  },
  {
    key: "electricity",
    title: "كهرباء وإنارة",
    subtitle: "قواطع، أفياش، إنارة",
    icon: <LuZap className="text-xl" />,
  },
  {
    key: "cooling",
    title: "تكييف وتبريد",
    subtitle: "تنظيف، فريون، صيانة",
    icon: <LuSnowflake className="text-xl" />,
  },
  {
    key: "carpentry",
    title: "نجارة وأثاث",
    subtitle: "أبواب، دواليب، تركيب",
    icon: <LuHammer className="text-xl" />,
  },
  {
    key: "paint",
    title: "دهان وديكورات",
    subtitle: "معجون، دهانات داخلية",
    icon: <LuPaintbrush className="text-xl" />,
  },
  {
    key: "devices",
    title: "أجهزة منزلية",
    subtitle: "غسالات، ثلاجات، أفران",
    icon: <LuPlug className="text-xl" />,
  },
];

const Step1TitleCategory = ({ title, setTitle, category, setCategory }) => {
  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm"
    >
      {/* شريط عنوان الخطوة */}
      <div className="bg-slate-50/90 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#025988] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
          1
        </span>
        <div className="text-right">
          <h2 className="text-base font-extrabold text-slate-900">
            عنوان وتصنيف العطل
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            حدد التخصص الرئيسي واكتب عنواناً واضحاً للمشكلة
          </p>
        </div>
      </div>

      {/* حقل عنوان الطلب */}
      <div className="mb-6 text-right">
        <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-2">
          عنوان الطلب <span className="text-rose-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: صيانة تسريب مياه تحت حوض المطبخ وتركيب محبس جديد"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/40 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0284c7] transition"
          />
          <LuSparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500 text-base pointer-events-none" />
        </div>
        <p className="text-[11px] text-slate-400 mt-1.5">
          اختر عنواناً مختصراً ويدل على المشكلة الأساسية بوضوح.
        </p>
      </div>

      {/* شبكة اختيار التصنيف */}
      <div className="text-right">
        <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-3">
          التصنيف الرئيسي للخدمة <span className="text-rose-500">*</span>
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {serviceCategoriesList.map((item) => {
            const isSelected = category === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setCategory(item.key)}
                className={`p-4 rounded-2xl border text-center transition cursor-pointer flex flex-col items-center justify-center gap-2 ${
                  isSelected
                    ? "bg-sky-50/70 border-2 border-[#0284c7] shadow-2xs"
                    : "bg-slate-50/50 border-slate-200/80 hover:border-sky-300 hover:bg-white"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
                    isSelected
                      ? "bg-[#0284c7] text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200/70"
                  }`}
                >
                  {item.icon}
                </div>

                <div>
                  <h3
                    className={`text-xs sm:text-sm font-extrabold ${
                      isSelected ? "text-[#025988]" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Step1TitleCategory;