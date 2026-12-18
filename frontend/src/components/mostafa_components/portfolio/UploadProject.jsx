/*
 * المكون (Component): UploadProject
 * الوصف (Purpose): يدير رفع الصور أو معاينتها ويمنح المستخدم أدوات اختيارها وإزالتها.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /portfolio
 * نقاط مهمة للشرح (Key Notes): props: UploadProject(categories,onPublish)؛ hooks: useState؛ تفاعلات: onDragOver, onDragLeave, onDrop, onChange.
 */
import { useState } from "react";
import { LuCloudUpload, LuImagePlus, LuUpload, LuX } from "react-icons/lu";

const MAX_SIZE = 15 * 1024 * 1024;
const MAX_IMAGES = 8;



const UploadProject = ({ categories, onPublish }) => {
  const [images, setImages] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(categories[0].key);
  const [beforeAfter, setBeforeAfter] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const addFiles = (fileList) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    const good = files.filter((f) => f.size <= MAX_SIZE);

    if (good.length < files.length) {
      setError("بعض الصور أكبر من 15 ميجا ومش هتترفع");
    }

    const room = MAX_IMAGES - images.length;
    if (good.length > room) setError(`الحد الأقصى ${MAX_IMAGES} صور للمشروع الواحد`);
    const added = good.slice(0, Math.max(0, room)).map((file) => ({ file, url: URL.createObjectURL(file) }));
    setImages(images.concat(added));
  };

  const removeImage = (url) => {
    URL.revokeObjectURL(url);
    setImages(images.filter((img) => img.url !== url));
  };


  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const publish = async () => {
    if (!title.trim()) {
      setError("لازم تكتب عنوان المشروع");
      return;
    }
    if (images.length === 0) {
      setError("لازم ترفع صورة واحدة على الأقل");
      return;
    }

    setBusy(true);
    setError("");
    const failure = await onPublish({
      title: title.trim(),
      description: description.trim(),
      category,
      beforeAfter,
      files: images.map((img) => img.file)
    });
    setBusy(false);
    if (failure) {
      setError(failure);
      return;
    }


    images.forEach((img) => URL.revokeObjectURL(img.url));
    setImages([]);
    setTitle("");
    setDescription("");
  };

  return (
    <div id="upload" className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 sm:p-6 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-5">
        <div className="flex min-w-0 items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 flex items-center justify-center text-xl">
            <LuCloudUpload />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#111C2D] dark:text-slate-100">إضافة وتوثيق مشروع جديد</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              ارفع صور العمل الفعلية وخصص مقارنة «قبل وبعد» لدعم تقييمك العام
            </p>
          </div>
        </div>
        <span className="self-start text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full">
          JPG, PNG بحد أقصى 15 ميجابايت للقطعة
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
        
        <div>
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={
            "min-w-0 h-56 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 px-3 text-center cursor-pointer " + (
            dragging ? "border-[#00658f] dark:border-sky-500 bg-sky-50 dark:bg-sky-500/10" : "border-transparent bg-[#F0F3FF] dark:bg-slate-800")
            }
          >
            <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 flex items-center justify-center text-2xl">
              <LuImagePlus />
            </div>
            <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
              اسحب الصور الميدانية وأفلتها هنا، أو اضغط للاستعراض
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              يُفضل رفع زوج من الصور المتناظرة (قبل البدء وبعد اكتمال الفحص والتنظيف)
            </div>
            <div className="flex gap-2 text-[10px]">
              <span className="bg-white dark:bg-slate-900 px-2 py-0.5 rounded">JPG</span>
              <span className="bg-white dark:bg-slate-900 px-2 py-0.5 rounded">PNG</span>
              <span className="bg-white dark:bg-slate-900 px-2 py-0.5 rounded">WEBP</span>
            </div>
            <input
              type="file"
              accept="image/png, image/jpeg, image/webp"
              multiple
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>

          {images.length > 0 &&
          <div className="flex flex-wrap gap-2 mt-3">
              {images.map(({ url }, i) =>
            <div key={url} className="relative w-24 h-20">
                  <img loading="lazy" decoding="async" src={url} alt="صورة مرفوعة" className="w-full h-full rounded-lg object-cover" />
                  {beforeAfter && i < 2 &&
              <span className="absolute bottom-1 right-1 text-[9px] bg-black/60 text-white px-1.5 rounded">
                      {i === 0 ? "قبل" : "بعد"}
                    </span>
              }
                  <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 text-xs flex items-center justify-center cursor-pointer"
              >
                    <LuX />
                  </button>
                </div>
            )}
            </div>
          }
        </div>

        
        <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-2xl p-4 flex flex-col gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              عنوان المشروع / الموقع
            </label>
            <input aria-label="عنوان المشروع / الموقع"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: إصلاح لوحة كهرباء - مدينة نصر"
            maxLength={120}
            className="w-full bg-white dark:bg-slate-900 rounded-xl px-4 py-3 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">وصف مختصر (اختياري)</label>
            <textarea aria-label="وصف مختصر (اختياري)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            maxLength={600}
            placeholder="إيه المشكلة واتحلت إزاي؟"
            className="w-full bg-white dark:bg-slate-900 rounded-xl px-4 py-2 text-sm outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">تصنيف العمل</label>
            <select aria-label="تصنيف العمل"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 rounded-xl px-4 py-3 text-sm outline-none cursor-pointer"
            >
              {categories.map((c) =>
              <option key={c.key} value={c.key}>
                  {c.name}
                </option>
              )}
            </select>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={beforeAfter}
              onChange={(e) => setBeforeAfter(e.target.checked)}
              className="w-4 h-4 cursor-pointer"
            />
            تفعيل وسم مقارنة (قبل / بعد)
          </label>

          {error &&
          <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 rounded-xl px-3 py-2">
              {error}
            </p>
          }

          <button
            type="button"
            onClick={publish}
            disabled={busy}
            className="flex items-center justify-center gap-2 bg-[#00658f] dark:bg-[#0077a8] hover:bg-[#00537a] dark:hover:bg-[#00537a] text-white font-bold text-sm py-3 rounded-xl cursor-pointer mt-auto disabled:opacity-60"
          >
            <LuUpload />
            {busy ? "جاري الرفع..." : "نشر وحفظ في المعرض"}
          </button>
        </div>
      </div>
    </div>);

};

export default UploadProject;