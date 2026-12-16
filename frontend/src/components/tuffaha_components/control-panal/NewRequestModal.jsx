import { base } from "../../../services/api";
import { useState } from "react";
import { IoClose } from "react-icons/io5";

const serviceOptions = [
  { key: "plumbing", label: "سباكة وتمديدات صحية" },
  { key: "electricity", label: "كهرباء وإنارة" },
  { key: "cooling", label: "تكييف وتبريد" },
  { key: "carpentry", label: "نجارة وتركيب أثاث" },
  { key: "paint", label: "نقاشة ودهانات" },
  { key: "devices", label: "صيانة أجهزة منزلية" },
];

const NewRequestModal = ({ isOpen, onClose, user, onSuccess }) => {
  const [form, setForm] = useState({
    title: "",
    category: "plumbing",
    description: "",
    budget: "",
    location: user?.city || "",
    time: "اليوم مساءً",
    isUrgent: false,
  });
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("requesterId", user._id);
      formData.append("title", form.title);
      formData.append("category", form.category);
      formData.append("description", form.description);
      formData.append("budget", form.budget);
      formData.append("location", form.location || user?.city || "غير محدد");
      formData.append("time", form.time);
      formData.append("isUrgent", form.isUrgent);

      const res = await fetch(base + "/api/services/post", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (res.ok) {
        setForm({
          title: "",
          category: "plumbing",
          description: "",
          budget: "",
          location: user?.city || "",
          time: "اليوم مساءً",
          isUrgent: false,
        });
        onSuccess();
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-slate-900">
            طلب خدمة صيانة جديدة
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-500 cursor-pointer"
          >
            <IoClose size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4 text-right">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              عنوان المشكلة أو الخدمة
            </label>
            <input
              required
              type="text"
              placeholder="مثال: إصلاح تسريب مياه في المطبخ"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                التخصص
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-sky-500"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                الميزانية المتوقعة (ج.م)
              </label>
              <input
                required
                type="number"
                placeholder="150"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                العنوان / الحي
              </label>
              <input
                required
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                الموعد المناسب
              </label>
              <input
                required
                type="text"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              وصف المشكلة بالتفصيل
            </label>
            <textarea
              required
              rows={3}
              placeholder="اكتب تفاصيل العطل والأدوات المطلوبة..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-amber-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isUrgent}
              onChange={(e) => setForm({ ...form, isUrgent: e.target.checked })}
              className="rounded accent-orange-500"
            />
            <span>طلب بأولوية عاجلة (وصول فوري)</span>
          </label>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#ff6b00] hover:bg-[#e55f00] text-white cursor-pointer"
            >
              {submitting ? "جاري النشر..." : "نشر الطلب الآن"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewRequestModal;