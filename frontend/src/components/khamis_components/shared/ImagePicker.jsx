/*
 * المكون (Component): ImagePicker
 * الوصف (Purpose): يدير اختيار الصور وإرفاقها وحذفها مع حدّ للعدد والحجم.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /pro/jobs, /orders, /orders/:id
 * نقاط مهمة للشرح (Key Notes): props: ImagePicker(items,onChange,max,maxMB,label)؛ تفاعلات: onClick, onChange.
 */
import { LuImagePlus, LuX } from "react-icons/lu";


export default function ImagePicker({ items, onChange, max = 4, maxMB = 5, label = "إرفاق صور" }) {
  const add = (e) => {
    const files = Array.from(e.target.files || []);
    const ok = files.filter((f) => f.size <= maxMB * 1024 * 1024);
    if (ok.length < files.length) alert(`بعض الصور أكبر من ${maxMB} ميجا ولن تُرفع`);
    const room = Math.max(0, max - items.length);
    if (ok.length > room) alert(`الحد الأقصى ${max} صور`);
    onChange(items.concat(ok.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }))));
    e.target.value = "";
  };

  const remove = (url) => {
    URL.revokeObjectURL(url);
    onChange(items.filter((i) => i.url !== url));
  };

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {items.map((img) =>
      <div key={img.url} className="relative h-20">
          <img loading="lazy" decoding="async" src={img.url} alt="" className="w-full h-full object-cover rounded-xl" />
          <button
          type="button"
          onClick={() => remove(img.url)}
          className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 flex items-center justify-center cursor-pointer"
        >
            <LuX />
          </button>
        </div>
      )}
      {items.length < max &&
      <label className="h-20 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-500/20 flex flex-col items-center justify-center gap-1 cursor-pointer text-slate-600 dark:text-slate-400">
          <LuImagePlus className="text-xl" />
          <span className="text-[10px] font-semibold">{label}</span>
          <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          multiple
          onChange={add}
          className="hidden"
        />
        </label>
      }
    </div>);

}