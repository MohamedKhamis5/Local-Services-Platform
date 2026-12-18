/*
 * المكون (Component): Step2ProblemDetails
 * الوصف (Purpose): يعرض مرحلة من خطوات الواجهة ويربط حالة اكتمالها بالتقدم.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /create-request
 * نقاط مهمة للشرح (Key Notes): props: Step2ProblemDetails(description,setDescription,media,setMedia)؛ hooks: useRef, useState؛ تفاعلات: onChange, onDragOver, onDrop, onClick.
 */
import { useRef, useState } from "react";
import { LuImagePlus, LuX, LuInfo, LuVideo, LuFilm } from "react-icons/lu";

const MAX_CHARS = 500;
const MAX_FILES = 5;
const MAX_MB = 15;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];



const Step2ProblemDetails = ({ description, setDescription, media, setMedia }) => {
  const fileInputRef = useRef(null);
  const [error, setError] = useState("");
  const remaining = MAX_FILES - media.length;
  const hasVideo = media.some((m) => m.kind === "video");

  const addFiles = (fileList) => {
    const files = Array.from(fileList || []);
    const problems = [];
    let videoTaken = hasVideo;
    const accepted = [];
    for (const file of files) {
      if (accepted.length >= remaining) {
        problems.push(`الحد الأقصى ${MAX_FILES} ملفات`);
        break;
      }
      const isVideo = file.type === "video/mp4";
      if (!isVideo && !IMAGE_TYPES.includes(file.type)) {
        problems.push(`"${file.name}" صيغة غير مدعومة`);
        continue;
      }
      if (file.size > MAX_MB * 1024 * 1024) {
        problems.push(`"${file.name}" أكبر من ${MAX_MB} ميجا`);
        continue;
      }
      if (isVideo && videoTaken) {
        problems.push("مسموح بفيديو واحد فقط");
        continue;
      }
      if (isVideo) videoTaken = true;
      accepted.push({ file, url: URL.createObjectURL(file), kind: isVideo ? "video" : "image" });
    }
    setError([...new Set(problems)].join(" • "));
    if (accepted.length) setMedia((prev) => [...prev, ...accepted]);
  };

  const remove = (url) => {
    URL.revokeObjectURL(url);
    setMedia((prev) => prev.filter((m) => m.url !== url));
    setError("");
  };

  return (
    <section dir="rtl" className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
      <div className="bg-slate-50/90 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 rounded-2xl p-3 sm:p-4 flex items-start sm:items-center gap-3.5 mb-6">
        <span className="w-8 h-8 rounded-full bg-[#025988] dark:bg-[#0077a8] text-white font-extrabold text-sm flex items-center justify-center shrink-0">2</span>
        <div className="text-right">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">وصف تفاصيل المشكلة وتوثيقها</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">الشرح الواضح والصور بيساعدوا الفني يقدّر التكلفة بدقة</p>
        </div>
      </div>

      <div className="mb-6 text-right">
        <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
          <label htmlFor="req-description" className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            وصف الأعراض والآثار الملاحظة <span className="text-rose-500 dark:text-rose-400">*</span>
          </label>
          <span className={`text-[11px] font-medium ${description.length >= MAX_CHARS ? "text-rose-500 dark:text-rose-400" : "text-slate-600 dark:text-slate-400"}`}>
            {description.length} / {MAX_CHARS} حرف
          </span>
        </div>
        <textarea
          id="req-description"
          rows={4}
          maxLength={MAX_CHARS}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="صف المشكلة بدقة: بدأت إمتى؟ فيه صوت أو ريحة أو تسريب مستمر؟ اتصلحت قبل كده؟"
          className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/60 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-[#0284c7] dark:focus:border-sky-500 transition leading-relaxed"
        />
        <p className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400 mt-2">
          <LuInfo className="text-sky-500 dark:text-sky-400 shrink-0 text-sm" />
          كل ما الشرح يكون مفصل، العروض بتكون أدق ومن غير مفاجآت وقت الزيارة.
        </p>
      </div>

      <div className="text-right">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
          <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            إرفاق صور أو فيديو للعطل <span className="font-normal text-slate-600 dark:text-slate-400 text-xs">(اختياري لكن مفيد جدًا)</span>
          </span>
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">متبقي ({remaining})</span>
        </div>

        {remaining > 0 &&
        <div
          role="button"
          tabIndex={0}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            addFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-[#0284c7] dark:hover:border-sky-500 bg-slate-50/50 dark:bg-slate-800/60 hover:bg-sky-50/30 dark:hover:bg-sky-500/20 rounded-2xl p-4 sm:p-6 text-center cursor-pointer transition"
        >
            <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,video/mp4"
            multiple
            className="hidden"
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
            <div className="w-12 h-12 rounded-2xl bg-sky-100/80 dark:bg-sky-500/15 text-[#0284c7] dark:text-sky-400 flex items-center justify-center mx-auto mb-3">
              <LuImagePlus className="text-2xl" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
              اسحب الملفات هنا أو <span className="text-[#0369a1] dark:text-sky-400 underline underline-offset-4">اضغط للاختيار من جهازك</span>
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
              JPG, PNG, WEBP, MP4 • حتى {MAX_FILES} ملفات (فيديو واحد) • بحد أقصى {MAX_MB} ميجابايت للملف
            </p>
          </div>
        }

        {error && <p role="alert" className="mt-2 text-[11px] font-semibold text-rose-700 dark:text-rose-400">{error}</p>}

        {media.length > 0 &&
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 mt-3">
            {media.map((m) =>
          <div key={m.url} className="relative h-24 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900">
                {m.kind === "video" ?
            <>
                    <video src={m.url} className="w-full h-full object-cover opacity-80" muted preload="metadata" />
                    <LuFilm className="absolute inset-0 m-auto text-2xl text-white" />
                  </> :

            <img loading="lazy" decoding="async" src={m.url} alt={m.file.name} className="w-full h-full object-cover" />
            }
                <button
              type="button"
              onClick={() => remove(m.url)}
              aria-label={`حذف ${m.file.name}`}
              className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-rose-600 transition cursor-pointer"
            >
                  <LuX className="text-xs" />
                </button>
                <span className="absolute bottom-0 inset-x-0 bg-slate-900/60 text-white text-[10px] px-2 py-0.5 truncate">{m.file.name}</span>
              </div>
          )}
            {remaining > 0 && !hasVideo &&
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-24 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 flex flex-col items-center justify-center gap-1 text-slate-600 dark:text-slate-400 text-[11px] font-bold cursor-pointer transition"
          >
                <LuVideo className="text-base" />
                + إضافة فيديو
              </button>
          }
          </div>
        }
      </div>
    </section>);

};

export default Step2ProblemDetails;