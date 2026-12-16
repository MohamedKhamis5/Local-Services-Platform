import { useRef } from "react";
import { LuImagePlus, LuX, LuInfo, LuImage } from "react-icons/lu";

const MAX_CHARS = 500;

const Step2ProblemDetails = ({
  description,
  setDescription,
  images,
  setImages,
}) => {
  const fileInputRef = useRef(null);

  const handleFilesChange = (fileList) => {
    const selected = Array.from(fileList || []).slice(0, 3 - images.length);
    const mapped = selected.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
    }));
    setImages((prev) => [...prev, ...mapped].slice(0, 3));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFilesChange(e.dataTransfer.files);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm"
    >
      {/* شريط عنوان الخطوة */}
      <div className="bg-slate-50/90 border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#025988] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
          2
        </span>
        <div className="text-right">
          <h2 className="text-base font-extrabold text-slate-900">
            وصف تفاصيل المشكلة وتوثيقها
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            الشرح الواضح والصور تساعد الفني في تقدير التكلفة بدقة
          </p>
        </div>
      </div>

      {/* وصف الأعراض */}
      <div className="mb-6 text-right">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs sm:text-sm font-bold text-slate-800">
            وصف الأعراض والآثار الملاحظة <span className="text-rose-500">*</span>
          </label>
          <span className="text-[11px] font-medium text-slate-400">
            {description.length} / {MAX_CHARS} حرف
          </span>
        </div>

        <textarea
          required
          rows={4}
          maxLength={MAX_CHARS}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="صف المشكلة بدقة: متى بدأت؟ هل هناك أصوات غير اعتيادية أو روائح أو تسريب مستمر؟ وهل سبق إجراء إصلاح أو محاولة سابقة لنفس المشكلة؟"
          className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50/40 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0284c7] transition leading-relaxed"
        />

        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-2">
          <LuInfo className="text-sky-500 shrink-0 text-sm" />
          <span>
            كلما كان الشرح مفصلاً، حصلت على عروض أسعار أكثر دقة بدون مفاجآت عند الزيارة.
          </span>
        </div>
      </div>

      {/* منطقة رفع الصور */}
      <div className="text-right">
        <label className="block text-xs sm:text-sm font-bold text-slate-800 mb-2.5">
          إرفاق صور أو مقاطع فيديو للعطل{" "}
          <span className="font-normal text-slate-400 text-xs">
            (اختياري ولكن مفيد جداً)
          </span>
        </label>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-200 hover:border-[#0284c7] bg-slate-50/50 hover:bg-sky-50/30 rounded-2xl p-6 text-center cursor-pointer transition"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFilesChange(e.target.files)}
          />

          <div className="w-12 h-12 rounded-2xl bg-sky-100/80 text-[#0284c7] flex items-center justify-center mx-auto mb-3">
            <LuImagePlus className="text-2xl" />
          </div>

          <p className="text-xs sm:text-sm font-bold text-slate-700">
            اسحب الصور هنا أو{" "}
            <span className="text-[#0284c7] underline underline-offset-4">
              اضغط للاختيار من جهازك
            </span>
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            صيغ مدعومة: JPG, PNG, WEBP • بحد أقصى 3 صور (حتى 5 ميجابايت للصورة)
          </p>
        </div>

        {/* معاينة الصور المرفوعة */}
        <div className="grid grid-cols-3 gap-3 mt-3">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative h-24 rounded-xl overflow-hidden border border-slate-200 group"
            >
              <img
                src={img.preview}
                alt={img.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                aria-label="حذف الصورة"
                className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-rose-600 transition cursor-pointer"
              >
                <LuX className="text-xs" />
              </button>
              <span className="absolute bottom-0 inset-x-0 bg-slate-900/60 text-white text-[10px] px-2 py-0.5 truncate">
                {img.name}
              </span>
            </div>
          ))}

          {Array.from({ length: Math.max(0, 3 - images.length) }).map((_, i) => (
            <button
              key={`placeholder-${i}`}
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="h-24 rounded-xl border border-dashed border-slate-200 bg-slate-50/40 hover:bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-400 text-[11px] cursor-pointer transition"
            >
              <LuImage className="text-base" />
              <span>مرفق {images.length + i + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Step2ProblemDetails;