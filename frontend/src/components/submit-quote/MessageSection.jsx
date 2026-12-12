import { LuSparkles, LuImagePlus, LuX } from "react-icons/lu";
import SectionTitle from "./SectionTitle";

const MAX_SIZE = 5 * 1024 * 1024; // 5 ميجا

// القسم 4: رسالة العرض والصور
const MessageSection = ({ form, onChange, template }) => {
  const addImages = (e) => {
    const files = Array.from(e.target.files);
    const good = files.filter((f) => f.size <= MAX_SIZE);

    if (good.length < files.length) {
      alert("بعض الصور أكبر من 5 ميجا ومش هتترفع");
    }

    const newImages = good.map((f) => ({
      file: f,
      url: URL.createObjectURL(f),
    }));

    onChange("images", form.images.concat(newImages));
    e.target.value = "";
  };

  const removeImage = (url) => {
    onChange(
      "images",
      form.images.filter((img) => img.url !== url)
    );
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">
      <SectionTitle
        num="4"
        title="تفاصيل العرض وملاحظاتك للعميل"
        subtitle="اشرح ما يشمله عرضك بالتفصيل لكسب ثقة العميل"
      />

      <div className="flex justify-between items-center mb-1.5">
        <label className="text-sm font-bold text-slate-800">
          رسالة العرض الفنية <span className="text-red-500">*</span>
        </label>
        <button
          type="button"
          onClick={() => onChange("message", template)}
          className="flex items-center gap-1 text-xs text-[#00658f] cursor-pointer"
        >
          <LuSparkles />
          إعادة تطبيق نص مقترح احترافي
        </button>
      </div>

      <textarea
        rows="5"
        value={form.message}
        onChange={(e) => onChange("message", e.target.value)}
        placeholder="اكتب تفاصيل عرضك للعميل..."
        className="w-full bg-[#F0F3FF] rounded-xl p-4 text-sm leading-7 outline-none resize-none"
      ></textarea>

      <div className="flex justify-between text-[11px] text-slate-500 mt-1 mb-5">
        <span>يساعد الوصف الشفاف على زيادة فرص اختيارك كحرفي مفضل</span>
        <span>{form.message.length} حرفا</span>
      </div>

      <div className="text-sm font-bold text-slate-800 mb-2">
        إرفاق صور سابقة لأعمال مماثلة أو قطع مقترحة (اختياري)
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <label className="h-28 bg-[#F0F3FF] rounded-xl flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-sky-50">
          <LuImagePlus className="text-2xl text-slate-600" />
          <span className="text-xs font-semibold text-slate-700">إضافة صورة عمل سابقة</span>
          <span className="text-[10px] text-slate-400">JPG, PNG بحد أقصى 5MB</span>
          <input
            type="file"
            accept="image/png, image/jpeg"
            multiple
            onChange={addImages}
            className="hidden"
          />
        </label>

        {form.images.map((img) => (
          <div key={img.url} className="relative h-28">
            <img src={img.url} alt="صورة عمل سابق" className="w-full h-full rounded-xl object-cover" />
            <button
              type="button"
              onClick={() => removeImage(img.url)}
              className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-white/90 text-slate-700 flex items-center justify-center cursor-pointer"
            >
              <LuX />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessageSection;
