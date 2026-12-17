import { useState } from "react";
import Modal from "../common/Modal";
import ImagePicker from "../common/ImagePicker";
import { api, errorMessage } from "../../lib/api";
import { orderCode } from "../../lib/orders";
import { DISPUTE_CATEGORIES } from "../../config/disputes";
import { DISPUTE_WINDOW_DAYS, formatMoney } from "../../config/locale";

// قرار 16: "الإبلاغ عن مشكلة" للطلب قيد التنفيذ أو المكتمل خلال 30 يومًا
export default function OpenDisputeModal({ order, onClose, onDone }) {
  const [category, setCategory] = useState(order.status === "in_progress" ? "no_show" : "quality");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async () => {
    if (description.trim().length < 10) {
      setError("اشرح المشكلة في 10 أحرف على الأقل");
      return;
    }
    setSending(true);
    const fd = new FormData();
    fd.append("orderId", order._id);
    fd.append("category", category);
    fd.append("description", description.trim());
    images.forEach((img) => fd.append("evidence", img.file));
    const res = await api("/api/disputes", { method: "POST", form: fd });
    setSending(false);
    if (!res.ok) {
      setError(errorMessage(res, "تعذر إرسال البلاغ"));
      return;
    }
    images.forEach((img) => URL.revokeObjectURL(img.url));
    onDone(res.data.message);
  };

  return (
    <Modal
      title={`الإبلاغ عن مشكلة — ${orderCode(order._id)}`}
      subtitle={`المبلغ (${formatMoney(order.finalPrice)}) يفضل محجوز لحد ما فريق الفض يراجع البلاغ ويحكم فيه. مهلة الإبلاغ ${DISPUTE_WINDOW_DAYS} يومًا من إنهاء العمل.`}
      onClose={onClose}
    >
      <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">نوع المشكلة</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {Object.entries(DISPUTE_CATEGORIES).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setCategory(key)}
            className={`text-right px-3 py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
              category === key
                ? "border-[#0284c7] dark:border-sky-500 bg-sky-50 dark:bg-sky-500/10 text-[#025988] dark:text-sky-400"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
        وصف المشكلة <span className="text-rose-500 dark:text-rose-400">*</span>
      </label>
      <textarea aria-label="وصف المشكلة"
        rows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={2000}
        placeholder="اكتب بالتفصيل إيه اللي حصل ومتى..."
        className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl p-3 text-sm outline-none resize-none mb-4"
      />

      <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">صور توضح المشكلة (اختياري، 4 بحد أقصى)</div>
      <ImagePicker items={images} onChange={setImages} max={4} label="إضافة صورة" />

      {error && <p className="text-xs text-rose-700 dark:text-rose-400 mt-3">{error}</p>}

      <div className="flex gap-2 mt-5">
        <button
          type="button"
          disabled={sending}
          onClick={submit}
          className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
        >
          {sending ? "جارٍ الإرسال..." : "إرسال البلاغ"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-bold cursor-pointer"
        >
          إلغاء
        </button>
      </div>
    </Modal>
  );
}
