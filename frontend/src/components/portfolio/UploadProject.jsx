import { useState } from "react";
import { LuCloudUpload, LuImagePlus, LuUpload, LuX } from "react-icons/lu";

const MAX_SIZE = 5 * 1024 * 1024; // 5 ميجا للصورة

// قسم إضافة مشروع جديد (رفع الصور + البيانات)
const UploadProject = ({ categories, onPublish }) => {
  const [images, setImages] = useState([]);
  const [location, locate] = useState(""),
    [description, describe] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0].key);
  const [beforeAfter, setBeforeAfter] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const addFiles = (fileList) => {
    const files = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/"),
    );
    const good = files.filter((f) => f.size <= MAX_SIZE);

    if (good.length < files.length) {
      alert("بعض الصور أكبر من 5 ميجا ومش هتترفع");
    }

    const newImages = good.map((f) => URL.createObjectURL(f));
    setImages(images.concat(newImages));
  };

  const removeImage = (url) => {
    setImages(images.filter((img) => img !== url));
  };

  // السحب والإفلات
  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const publish = () => {
    if (!title.trim()) {
      setError("لازم تكتب عنوان المشروع");
      return;
    }
    if (images.length === 0) {
      setError("لازم ترفع صورة واحدة على الأقل");
      return;
    }

    onPublish({ location, description, title, category, beforeAfter, images });

    // نفضي الفورم
    setImages([]);
    setTitle("");
    setError("");
  };

  return (
    <div
      id="upload"
      className="bg-white rounded-3xl shadow-sm p-6 scroll-mt-24"
    >
      <input
        className="p-3 border rounded-xl"
        placeholder="الموقع"
        value={location}
        onChange={(e) => locate(e.target.value)}
      />
      <input
        className="p-3 border rounded-xl"
        placeholder="وصف العمل"
        value={description}
        onChange={(e) => describe(e.target.value)}
      />
      <div className="flex justify-between items-start gap-3 mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#00658f] flex items-center justify-center text-xl">
            <LuCloudUpload />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#111C2D]">
              إضافة وتوثيق مشروع جديد
            </h2>
            <p className="text-xs text-slate-500">
              ارفع صور العمل الفعلية وخصص مقارنة «قبل وبعد» لدعم تقييمك العام
            </p>
          </div>
        </div>
        <span className="text-[11px] bg-slate-100 text-slate-500 px-3 py-1 rounded-full shrink-0">
          JPG, PNG بحد أقصى 5 ميجابايت للقطعة
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
        {/* مكان رفع الصور */}
        <div>
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={
              "h-56 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 text-center cursor-pointer " +
              (dragging
                ? "border-[#00658f] bg-sky-50"
                : "border-transparent bg-[#F0F3FF]")
            }
          >
            <div className="w-14 h-14 rounded-full bg-white text-slate-700 flex items-center justify-center text-2xl">
              <LuImagePlus />
            </div>
            <div className="text-sm font-bold text-slate-800">
              اسحب الصور الميدانية وأفلتها هنا، أو اضغط للاستعراض
            </div>
            <div className="text-[11px] text-slate-500">
              يُفضل رفع زوج من الصور المتناظرة (قبل البدء وبعد اكتمال الفحص
              والتنظيف)
            </div>
            <div className="flex gap-2 text-[10px]">
              <span className="bg-white px-2 py-0.5 rounded">JPG</span>
              <span className="bg-white px-2 py-0.5 rounded">PNG</span>
              <span className="bg-white px-2 py-0.5 rounded">WEBP</span>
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

          {images.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {images.map((url, i) => (
                <div key={url} className="relative w-24 h-20">
                  <img
                    src={url}
                    alt="صورة مرفوعة"
                    className="w-full h-full rounded-lg object-cover"
                  />
                  {beforeAfter && i < 2 && (
                    <span className="absolute bottom-1 right-1 text-[9px] bg-black/60 text-white px-1.5 rounded">
                      {i === 0 ? "قبل" : "بعد"}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(url)}
                    className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white/90 text-slate-700 text-xs flex items-center justify-center cursor-pointer"
                  >
                    <LuX />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* بيانات المشروع */}
        <div className="bg-[#F0F3FF] rounded-2xl p-4 flex flex-col gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              عنوان المشروع / الموقع
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: إصلاح لوحة كهرباء - دمياط الجديدة"
              className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              تصنيف العمل
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={beforeAfter}
              onChange={(e) => setBeforeAfter(e.target.checked)}
              className="w-4 h-4 cursor-pointer"
            />
            تفعيل وسم مقارنة (قبل / بعد)
          </label>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={publish}
            className="flex items-center justify-center gap-2 bg-[#00658f] hover:bg-[#00537a] text-white font-bold text-sm py-3 rounded-xl cursor-pointer mt-auto"
          >
            <LuUpload />
            نشر وحفظ في المعرض
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadProject;
