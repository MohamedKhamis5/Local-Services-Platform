/*
 * المكون (Component): ServiceFormModal
 * الوصف (Purpose): يعرض نافذة مخصصة لمعالجة إدخال المستخدم وحفظه.
 * المسؤول (Owner): مصطفى
 * الصفحة (Page): /manage-services
 * نقاط مهمة للشرح (Key Notes): props: ServiceFormModal(service,categories,onSave,onClose)؛ hooks: useState؛ تفاعلات: onClick, onSubmit, onChange.
 */
import { useState } from "react";
import { LuX } from "react-icons/lu";

const empty = {
  title: "",
  description: "",
  category: "cooling",
  price: "",
  duration: 30,
  warranty: 30,
  includes: ""
};


const ServiceFormModal = ({ service, categories, onSave, onClose }) => {

  const [form, setForm] = useState(
    service ? { ...service, includes: (service.includes || []).join("، ") } : empty
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (key, value) => {
    setForm({ ...form, [key]: value });
  };


  const submit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !(Number(form.price) > 0)) {
      setError("لازم تكتب اسم الخدمة وسعر أكبر من صفر");
      return;
    }

    setBusy(true);
    setError("");
    const failure = await onSave({
      ...form,
      title: form.title.trim(),
      price: Number(form.price),
      duration: Number(form.duration),
      warranty: Number(form.warranty),

      includes: form.includes.
      split(/[،,]/).
      map((s) => s.trim()).
      filter(Boolean)
    });
    setBusy(false);
    if (failure) setError(failure);
  };

  const field = "w-full bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-3 text-sm outline-none";
  const label = "block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5";

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        dir="rtl"
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold text-[#111C2D] dark:text-slate-100">
            {service ? "تعديل الخدمة" : "إضافة خدمة أو باقة جديدة"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
          >
            <LuX />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className={label}>اسم الخدمة *</label>
            <input aria-label="اسم الخدمة"
            value={form.title}
            onChange={(e) => change("title", e.target.value)}
            className={field}
            />
          </div>

          <div>
            <label className={label}>الوصف</label>
            <textarea aria-label="الوصف"
            rows="3"
            value={form.description}
            onChange={(e) => change("description", e.target.value)}
            className={field + " resize-none"}
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={label}>التخصص</label>
              <select aria-label="التخصص"
              value={form.category}
              onChange={(e) => change("category", e.target.value)}
              className={field + " cursor-pointer"}
              >
                {categories.map((c) =>
                <option key={c.key} value={c.key}>
                    {c.name}
                  </option>
                )}
              </select>
            </div>
            <div>
              <label className={label}>السعر الثابت *</label>
              <input aria-label="السعر الثابت"
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => change("price", e.target.value)}
              className={field}
              />
            </div>
            <div>
              <label className={label}>المدة (بالدقائق)</label>
              <input aria-label="المدة (بالدقائق)"
              type="number"
              min="0"
              value={form.duration}
              onChange={(e) => change("duration", e.target.value)}
              className={field}
              />
            </div>
            <div>
              <label className={label}>الضمان</label>
              <select aria-label="الضمان"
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
            <input aria-label="تشمل الخدمة (افصل بينهم بفاصلة)"
            value={form.includes}
            onChange={(e) => change("includes", e.target.value)}
            placeholder="المصنعية، غسيل الفلاتر، قياس الضغط"
            className={field}
            />
          </div>

          {error &&
          <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/25 rounded-xl px-3 py-2">
              {error}
            </p>
          }

          <div className="flex flex-col-reverse sm:flex-row gap-2">
            <button
              type="submit"
              disabled={busy}
              className="flex-1 bg-[#C2410C] hover:bg-[#9A3412] text-white font-bold text-sm py-3 rounded-xl cursor-pointer disabled:opacity-60"
            >
              {busy ? "جاري الحفظ..." : "حفظ الخدمة"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-[#F0F3FF] dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm py-3 rounded-xl cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </div>
      </form>
    </div>);

};

export default ServiceFormModal;