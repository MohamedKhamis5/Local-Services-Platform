/*
 * المكون (Component): ReviewFormModal
 * الوصف (Purpose): يعرض نموذج تقييم الطلب ويحفظ النجوم والمعايير وتعليقات الصور.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /orders
 * نقاط مهمة للشرح (Key Notes): props: ReviewFormModal(order,onClose,onDone)؛ hooks: useState, useRef, useEffect؛ API: /api/reviews؛ مكونات: Modal, StarRating, ImagePicker؛ تفاعلات: onClose, onSubmit, onChange.
 */
import { useEffect, useRef, useState } from "react";
import { LuBadgeCheck } from "react-icons/lu";
import Modal from "./Modal";
import StarRating from "./StarRating";
import ImagePicker from "./ImagePicker";
import { api, errorMessage } from "../../../lib/api";
import { STAR_LABELS, REVIEW_CRITERIA } from "../../../config/reviews";
import { orderCode } from "../../../lib/orders";


export default function ReviewFormModal({ order, onClose, onDone }) {
  const [rating, setRating] = useState(0);
  const [criteria, setCriteria] = useState({ punctuality: 0, quality: 0, value: 0 });
  const [comment, setComment] = useState("");
  const [images, setImages] = useState([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");


  const imagesRef = useRef(images);
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);
  useEffect(() => () => imagesRef.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return setError("اختر عدد النجوم أولًا");
    setSending(true);
    setError("");
    const form = new FormData();
    form.append("orderId", order._id);
    form.append("rating", String(rating));
    Object.entries(criteria).forEach(([k, v]) => form.append(k, String(v)));
    form.append("comment", comment.trim());
    images.forEach((i) => form.append("images", i.file));
    const res = await api("/api/reviews", { method: "POST", form });
    setSending(false);
    if (!res.ok) return setError(errorMessage(res, "تعذر إرسال التقييم"));
    onDone(res.data.message);
  };

  return (
    <Modal title="أضف تقييمك للخدمة المنفذة" subtitle="تقييمك بيساعد العملاء التانيين وبيكافئ المهني المتميز" onClose={onClose} width="max-w-xl">
      <form onSubmit={submit} className="space-y-5">
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-4 flex items-center gap-3">
          <LuBadgeCheck className="text-2xl text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="min-w-0 text-sm">
            <p className="font-extrabold text-slate-900 dark:text-slate-100 truncate">{order.technicianName || "الفني"}</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
              {order.title} • رقم الطلب {order.orderCode || orderCode(order._id)}
            </p>
          </div>
        </div>

        <div className="text-center space-y-1">
          <StarRating value={rating} onChange={(v) => {setRating(v);setError("");}} size="text-4xl" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300 h-5">{rating ? `${STAR_LABELS[rating]} (${rating} من 5)` : "اضغط على النجوم للتقييم"}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {REVIEW_CRITERIA.map((c) =>
          <div key={c.key} className="rounded-2xl border border-slate-100 dark:border-slate-800 p-3 text-center space-y-1">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{c.label}</p>
              <StarRating value={criteria[c.key]} onChange={(v) => setCriteria((s) => ({ ...s, [c.key]: v }))} size="text-base" />
            </div>
          )}
        </div>

        <label className="block">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">احكِ عن تجربتك</span>
          <textarea
            rows={4}
            value={comment}
            maxLength={1000}
            onChange={(e) => setComment(e.target.value)}
            placeholder="إيه اللي عجبك؟ هل التزم بالموعد؟ الشغل كان نظيف؟"
            className="mt-1.5 w-full bg-slate-50 dark:bg-slate-800 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-sky-600/20 dark:focus:ring-sky-400/30 resize-none"
          />
          <span className="block text-left text-[11px] text-slate-600 dark:text-slate-400">{comment.length}/1000</span>
        </label>

        <div className="space-y-1.5">
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">صور الشغل بعد التنفيذ (حتى 3 صور، اختياري)</p>
          <ImagePicker items={images} onChange={setImages} max={3} label="إرفاق صورة" />
        </div>

        {error && <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 rounded-xl px-3 py-2" role="alert">{error}</p>}

        <button
          type="submit"
          disabled={sending}
          className="w-full py-3.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-extrabold cursor-pointer disabled:opacity-60"
        >
          {sending ? "جاري الإرسال..." : "إرسال التقييم واعتماد المراجعة"}
        </button>
      </form>
    </Modal>);

}