/*
 * المكون (Component): Step1TitleCategory
 * الوصف (Purpose): يعرض مرحلة من خطوات الواجهة ويربط حالة اكتمالها بالتقدم.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /create-request
 * نقاط مهمة للشرح (Key Notes): props: Step1TitleCategory(title,setTitle,category,setCategory)؛ تفاعلات: onChange, onClick.
 */
import { LuSparkles } from "react-icons/lu";
import { CATEGORIES } from "../../../config/categories";

const subtitles = {
  plumbing: "تسريبات، خلاطات، سخانات",
  electricity: "قواطع، أفياش، إنارة",
  cooling: "تنظيف، فريون، صيانة",
  carpentry: "أبواب، دواليب، تركيب",
  paint: "معجون، دهانات داخلية",
  devices: "غسالات، ثلاجات، بوتاجازات",
  cleaning: "شقق، بعد التشطيب، سجاد",
  gardening: "نجيل، تقليم، تنسيق"
};


const serviceCategoriesList = CATEGORIES.map((c) => ({
  key: c.key,
  title: c.label,
  subtitle: subtitles[c.key],
  icon: <c.icon className="text-xl" />
}));

const Step1TitleCategory = ({ title, setTitle, category, setCategory }) => {
  return (
    <section
      dir="rtl"
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm"
    >
      
      <div className="bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 rounded-2xl p-4 flex items-center gap-3.5 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#025988] dark:bg-[#0077a8] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
          1
        </span>
        <div className="text-right">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            عنوان وتصنيف العطل
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            حدد التخصص الرئيسي واكتب عنواناً واضحاً للمشكلة
          </p>
        </div>
      </div>

      
      <div className="mb-6 text-right">
        <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
          عنوان الطلب <span className="text-rose-500 dark:text-rose-400">*</span>
        </label>
        <div className="relative">
          <input aria-label="عنوان الطلب"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="مثال: صيانة تسريب مياه تحت حوض المطبخ وتركيب محبس جديد"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/60 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500 transition"
          />
          <LuSparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500 dark:text-sky-400 text-base pointer-events-none" />
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1.5">
          اختر عنواناً مختصراً ويدل على المشكلة الأساسية بوضوح.
        </p>
      </div>

      
      <div className="text-right">
        <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">
          التصنيف الرئيسي للخدمة <span className="text-rose-500 dark:text-rose-400">*</span>
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {serviceCategoriesList.map((item) => {
            const isSelected = category === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setCategory(item.key)}
                className={`p-4 rounded-2xl border text-center transition cursor-pointer flex flex-col items-center justify-center gap-2 ${
                isSelected ?
                "bg-sky-50/70 dark:bg-sky-500/10 border-2 border-[#0284c7] dark:border-sky-500 shadow-2xs" :
                "bg-slate-50/50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-500/50 hover:bg-white dark:hover:bg-slate-700"}`
                }
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition ${
                  isSelected ?
                  "bg-[#0284c7] text-white shadow-xs" :
                  "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800"}`
                  }
                >
                  {item.icon}
                </div>

                <div>
                  <h3
                    className={`text-xs sm:text-sm font-extrabold ${
                    isSelected ? "text-[#025988] dark:text-sky-400" : "text-slate-800 dark:text-slate-200"}`
                    }
                  >
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </button>);

          })}
        </div>
      </div>
    </section>);

};

export default Step1TitleCategory;