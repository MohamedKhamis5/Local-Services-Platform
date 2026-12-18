/*
 * المكون (Component): MessageSection
 * الوصف (Purpose): يتيح للمهني كتابة الرسالة المرفقة بعرض السعر.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /submit-quote/:id
 * نقاط مهمة للشرح (Key Notes): props: MessageSection(form,onChange,template,maxImages)؛ مكونات: SectionTitle؛ تفاعلات: onClick, onChange.
 */
import { LuSparkles, LuImagePlus, LuX } from "react-icons/lu";
import SectionTitle from "./SectionTitle";

const MAX_SIZE = 5 * 1024 * 1024;


const MessageSection = ({ form, onChange, template, maxImages = 3 }) => {
  const addImages = (e) => {
    const files = Array.from(e.target.files);
    const good = files.filter((f) => f.size <= MAX_SIZE);

    if (good.length < files.length) {
      alert("بعض الصور أكبر من 5 ميجا ومش هتترفع");
    }
    const room = maxImages - form.images.length;
    if (good.length > room) {
      alert(`الحد الأقصى ${maxImages} صور للعرض`);
    }

    const newImages = good.slice(0, Math.max(0, room)).map((f) => ({
      file: f,
      url: URL.createObjectURL(f)
    }));

    onChange("images", form.images.concat(newImages));
    e.target.value = "";
  };

  const removeImage = (url) => {
    URL.revokeObjectURL(url);
    onChange(
      "images",
      form.images.filter((img) => img.url !== url)
    );
  };

  return (
    <div className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 sm:p-6">
      <SectionTitle
        num="4"
        title="تفاصيل العرض وملاحظاتك للعميل"
        subtitle="اشرح ما يشمله عرضك بالتفصيل لكسب ثقة العميل"
      />

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-1.5">
        <label className="text-sm font-bold text-slate-800 dark:text-slate-200">
          رسالة العرض الفنية <span className="text-red-500 dark:text-red-400">*</span>
        </label>
        <button
          type="button"
          onClick={() => onChange("message", template)}
          className="flex items-center gap-1 text-xs text-[#00658f] dark:text-sky-400 cursor-pointer"
        >
          <LuSparkles />
          إعادة تطبيق نص مقترح احترافي
        </button>
      </div>

      <textarea aria-label="رسالة العرض الفنية"
      rows="5"
      value={form.message}
      onChange={(e) => onChange("message", e.target.value)}
      placeholder="اكتب تفاصيل عرضك للعميل..."
      className="w-full bg-[#F0F3FF] dark:bg-slate-800 rounded-xl p-4 text-sm leading-7 outline-none resize-none"
      ></textarea>

      <div className="flex flex-wrap justify-between gap-1 text-[11px] text-slate-600 dark:text-slate-400 mt-1 mb-5">
        <span>يساعد الوصف الشفاف على زيادة فرص اختيارك كحرفي مفضل</span>
        <span>{form.message.length} حرفا</span>
      </div>

      <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
        إرفاق صور سابقة لأعمال مماثلة أو قطع مقترحة (اختياري)
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        <label
          className={
          "h-28 bg-[#F0F3FF] dark:bg-slate-800 rounded-xl flex flex-col items-center justify-center gap-1 " + (
          form.images.length >= maxImages ? "opacity-50 pointer-events-none" : "cursor-pointer hover:bg-sky-50 dark:hover:bg-sky-500/20")
          }
        >
          <LuImagePlus className="text-2xl text-slate-600 dark:text-slate-300" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">إضافة صورة عمل سابقة</span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400">
            JPG, PNG, WEBP بحد أقصى 5MB ({form.images.length}/{maxImages})
          </span>
          <input
            type="file"
            accept="image/png, image/jpeg, image/webp"
            multiple
            onChange={addImages}
            className="hidden"
          />
        </label>

        {form.images.map((img) =>
        <div key={img.url} className="relative h-28">
            <img loading="lazy" decoding="async" src={img.url} alt="صورة عمل سابق" className="w-full h-full rounded-xl object-cover" />
            <button
            type="button"
            onClick={() => removeImage(img.url)}
            className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 flex items-center justify-center cursor-pointer"
          >
              <LuX />
            </button>
          </div>
        )}
      </div>
    </div>);

};

export default MessageSection;