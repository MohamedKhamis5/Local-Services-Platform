import { useState } from "react";
import { LuX } from "react-icons/lu";

const empty = {
  title: "",
  description: "",
  category: "cooling",
  price: "",
  duration: 30,
  warranty: 30,
  includes: "",
};

// نافذة إضافة أو تعديل خدمة
const ServiceFormModal = ({ service, categories, onSave, onClose }) => {
  // لو بنعدل نبدأ ببيانات الخدمة، ولو بنضيف نبدأ فاضي
  const [form, setForm] = useState(
    service ? { ...service, includes: service.includes.join("، ") } : empty
  );
  const [error, setError] = useState("");

  const change = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !(Number(form.price) > 0)) {
      setError("لازم تكتب اسم الخدمة وسعر أكبر من صفر");
      return;
    }

    onSave({
      ...form,
      price: Number(form.price),
      duration: Number(form.duration),
      warranty: Number(form.warranty),
      // "أ، ب، ج" => ["أ", "ب", "ج"]
      includes: form.includes
        .split(/[،,]/)
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };

  const field = "w-full bg-[#F0F3FF] rounded-xl px-4 py-3 text-sm outline-none";
  const label = "block text-xs font-bold text-slate-700 mb-1.5";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        dir="rtl"
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold text-[#111C2D]">
            {service ? "تعديل الخدمة" : "إضافة خدمة أو باقة جديدة"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <LuX />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className={label}>اسم الخدمة *</label>
            <input
              value={form.title}
              onChange={(e) => change("title", e.target.value)}
              className={field}
            />
          </div>

          <div>
            <label className={label}>الوصف</label>
            <textarea
              rows="3"
              value={form.description}
              onChange={(e) => change("description", e.target.value)}
              className={field + " resize-none"}
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>التخصص</label>
              <select
                value={form.category}
                onChange={(e) => change("category", e.target.value)}
                className={field + " cursor-pointer"}
              >
                {categories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label}>السعر الثابت *</label>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => change("price", e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label className={label}>المدة (بالدقائق)</label>
              <input
                type="number"
                min="0"
                value={form.duration}
                onChange={(e) => change("duration", e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label className={label}>الضمان</label>
              <select
                value={form.warranty}
                onChange={(e) => change("warranty", e.target.value)}
                className={field + " cursor-pointer"}
              >
                <option value={15}>15 يوما</option>
                <option value={30}>30 يوما</option>
                <option value={60}>60 يوما</option>
                <option value={90}>90 يوما</option>
              </select>
            </div>
          </div>

          <div>
            <label className={label}>تشمل الخدمة (افصل بينهم بفاصلة)</label>
            <input
              value={form.includes}
              onChange={(e) => change("includes", e.target.value)}
              placeholder="أجور اليد، غسيل الفلاتر، قياس الضغط"
              className={field}
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm py-3 rounded-xl cursor-pointer"
            >
              حفظ الخدمة
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-[#F0F3FF] text-slate-700 font-bold text-sm py-3 rounded-xl cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ServiceFormModal;
