/*
 * المكون (Component): EditRequestModal
 * الوصف (Purpose): يعرض نافذة مخصصة لمعالجة إدخال المستخدم وحفظه.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): props: EditRequestModal(order,onClose,onSaved)؛ hooks: useState؛ API: /api/orders/${…}؛ مكونات: Modal؛ تفاعلات: onClose, onSubmit, onChange, onClick.
 */
import { useState } from "react";
import Modal from "../../khamis_components/shared/Modal";
import { api, errorMessage } from "../../../lib/api";
import { BUDGET_PRESETS, TIME_SLOTS, budgetPayload, orderBudget } from "../../../config/requests";

const field = "w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-[#006591]/40 dark:focus:border-sky-500/40 focus:bg-white dark:focus:bg-slate-800 px-3.5 py-2.5 text-sm outline-none transition";
const today = () => new Date().toISOString().slice(0, 10);


export default function EditRequestModal({ order, onClose, onSaved }) {
  const initialBudget = orderBudget(order);
  const [form, setForm] = useState({
    title: order.title || "",
    description: order.description || "",
    date: order.date ? String(order.date).slice(0, 10) : today(),
    timeSlot: order.timeSlot || (order.isUrgent ? "urgent" : "morning")
  });
  const [budget, setBudget] = useState(initialBudget);
  const [publish, setPublish] = useState(order.isPublished !== false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const presetKey = BUDGET_PRESETS.find((p) => p.type === budget.type && (p.type === "inspection" || p.min === budget.min && p.max === budget.max))?.key;

  const submit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return setError("عنوان الطلب قصير جدًا");
    if (form.description.trim().length < 5) return setError("اكتب وصفًا للمشكلة");
    if (budget.type === "fixed" && !(Number(budget.amount) > 0)) return setError("أدخل ميزانية صحيحة أو اختر نطاقًا");
    setBusy(true);
    setError("");
    const res = await api(`/api/orders/${order._id}`, {
      method: "PATCH",
      body: { ...form, ...budgetPayload(budget), isPublished: publish }
    });
    setBusy(false);
    if (!res.ok) return setError(errorMessage(res, "تعذر حفظ التعديلات"));
    onSaved(res.data.message);
  };

  return (
    <Modal title="تعديل الطلب" subtitle="التعديل متاح قبل قبول أي عرض" onClose={onClose} width="max-w-xl">
      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">عنوان الطلب</span>
          <input value={form.title} onChange={set("title")} maxLength={120} className={field} />
        </label>
        <label className="block">
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">وصف المشكلة</span>
          <textarea rows={3} value={form.description} onChange={set("description")} maxLength={500} className={`${field} resize-none`} />
        </label>
        <div>
          <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">الميزانية</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BUDGET_PRESETS.map((p) =>
            <button
              key={p.key}
              type="button"
              onClick={() => setBudget({ type: p.type, min: p.min, max: p.max, amount: p.max })}
              className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${presetKey === p.key ? "bg-[#006591] dark:bg-[#0077a8] text-white border-[#006591] dark:border-sky-500" : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"}`}
            >
                {p.label}
              </button>
            )}
          </div>
          <input
            type="number"
            min={1}
            value={budget.type === "fixed" ? budget.amount || "" : ""}
            onChange={(e) => setBudget({ type: "fixed", amount: e.target.value, min: 0, max: 0 })}
            aria-label="مبلغ محدد بالجنيه"
            placeholder="أو مبلغ محدد بالجنيه"
            className={`${field} mt-2`}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">تاريخ الزيارة</span>
            <input type="date" min={today()} value={form.date} onChange={set("date")} className={field} />
          </label>
          <label className="block">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">الفترة</span>
            <select value={form.timeSlot} onChange={set("timeSlot")} className={`${field} cursor-pointer`}>
              {TIME_SLOTS.map((s) =>
              <option key={s.key} value={s.key}>{s.title} ({s.sub})</option>
              )}
            </select>
          </label>
        </div>
        {order.isPublished === false &&
        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={publish} onChange={(e) => setPublish(e.target.checked)} className="w-4 h-4 accent-[#006591] dark:accent-sky-500" />
            نشر الطلب الآن لاستقبال العروض (حاليًا مسودة)
          </label>
        }
        {error && <p role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 rounded-xl px-3 py-2">{error}</p>}
        <div className="flex gap-2">
          <button type="submit" disabled={busy} className="flex-1 py-3 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold cursor-pointer disabled:opacity-60">
            {busy ? "جاري الحفظ..." : "حفظ التعديلات"}
          </button>
          <button type="button" onClick={onClose} className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold cursor-pointer">
            إلغاء
          </button>
        </div>
      </form>
    </Modal>);

}