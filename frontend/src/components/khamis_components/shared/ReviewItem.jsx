/*
 * المكون (Component): ReviewItem
 * الوصف (Purpose): يعرض تقييمًا واحدًا ويتيح مفيدًا والإبلاغ والرد وفق صلاحيات المستخدم.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id, /reviews
 * نقاط مهمة للشرح (Key Notes): props: ReviewItem(review,mode,loggedIn,onHelpful,onReport,onReply)؛ hooks: useState؛ مكونات: StarRating, ProviderAvatar؛ تفاعلات: onSubmit, onChange, onClick.
 */
import { useState } from "react";
import { MdVerified } from "react-icons/md";
import { LuThumbsUp, LuFlag, LuReply, LuShieldCheck, LuReceipt } from "react-icons/lu";
import StarRating from "./StarRating";
import ProviderAvatar from "./ProviderAvatar";
import { fileUrl, formatDate } from "../../../config/locale";


export default function ReviewItem({ review: r, mode = "public", loggedIn, onHelpful, onReport, onReply }) {
  const [replying, setReplying] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const sendReply = async (e) => {
    e.preventDefault();
    if (text.trim().length < 2) return setError("اكتب نص الرد");
    setBusy(true);
    const err = await onReply(r.id, text.trim());
    setBusy(false);
    if (err) setError(err);else
    setReplying(false);
  };

  const tags = [
  r.paidOnline && { icon: LuReceipt, text: "دفع آمن عبر المنصة" },
  r.warrantyDays > 0 && { icon: LuShieldCheck, text: `ضمان ${r.warrantyDays} يوم` }].
  filter(Boolean);

  return (
    <article className="py-6 border-b border-slate-100 dark:border-slate-800 last:border-0 space-y-3">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ProviderAvatar name={r.customer.name} src={r.customer.avatar} className="w-11 h-11 text-sm" />
          <div className="min-w-0">
            <p className="font-extrabold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1">
              {r.customer.name}
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 rounded-full px-2 py-0.5">
                <MdVerified /> عميل موثق
              </span>
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {[r.customer.area, formatDate(r.createdAt)].filter(Boolean).join(" • ")}
            </p>
          </div>
        </div>
        <StarRating value={r.rating} size="text-sm" />
      </header>

      {r.serviceTitle && <p className="text-xs font-bold text-[#006591] dark:text-sky-400">الخدمة: {r.serviceTitle}</p>}
      {r.comment ?
      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">{r.comment}</p> :

      <p className="text-sm text-slate-600 dark:text-slate-400 italic">قيّم الخدمة بدون تعليق مكتوب.</p>
      }

      {r.images?.length > 0 &&
      <div className="flex gap-2 flex-wrap">
          {r.images.map((src) =>
        <a key={src} href={fileUrl(src)} target="_blank" rel="noopener noreferrer" aria-label="فتح صورة العميل بالحجم الكامل">
              <img loading="lazy" decoding="async" src={fileUrl(src)} alt="صورة من العميل" className="w-20 h-20 rounded-xl object-cover border border-slate-100 dark:border-slate-800" />
            </a>
        )}
        </div>
      }

      {tags.length > 0 &&
      <ul className="flex flex-wrap gap-2">
          {tags.map(({ icon: Icon, text: t }) =>
        <li key={t} className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 rounded-lg px-2 py-1">
              <Icon /> {t}
            </li>
        )}
        </ul>
      }

      {r.reply &&
      <div className="mr-4 sm:mr-8 rounded-2xl bg-sky-50/70 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/25 p-4">
          <p className="text-xs font-extrabold text-[#006591] dark:text-sky-400 mb-1">رد المهني • {formatDate(r.reply.at)}</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{r.reply.text}</p>
        </div>
      }

      {replying &&
      <form onSubmit={sendReply} className="mr-4 sm:mr-8 space-y-2">
          <textarea
          rows={3}
          value={text}
          maxLength={600}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
          }}
          aria-label="ردك على التقييم"
          placeholder="اكتب ردك بأسلوب لطيف ومهني..."
          className="w-full rounded-xl bg-slate-50 dark:bg-slate-800 p-3 text-sm outline-none focus:ring-2 focus:ring-sky-600/20 dark:focus:ring-sky-400/30 resize-none"
        />
          {error && <p className="text-xs text-rose-700 dark:text-rose-400 font-semibold">{error}</p>}
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className="px-4 py-2 rounded-xl bg-[#006591] dark:bg-[#0077a8] text-white text-xs font-bold cursor-pointer disabled:opacity-60">
              {busy ? "جاري النشر..." : "نشر الرد"}
            </button>
            <button type="button" onClick={() => setReplying(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer">
              إلغاء
            </button>
          </div>
        </form>
      }

      <footer className="flex flex-wrap items-center gap-4 text-xs">
        {mode === "public" ?
        <>
            <button
            type="button"
            disabled={!loggedIn}
            title={loggedIn ? "" : "سجّل الدخول للتصويت"}
            onClick={() => onHelpful(r.id)}
            aria-pressed={r.helpedByMe}
            className={`inline-flex items-center gap-1 font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${r.helpedByMe ? "text-[#006591] dark:text-sky-400" : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
              <LuThumbsUp /> مفيد ({r.helpfulCount})
            </button>
            {loggedIn &&
          <button
            type="button"
            disabled={r.reportedByMe}
            onClick={() => onReport(r.id)}
            className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer disabled:cursor-default disabled:hover:text-slate-400"
          >
                <LuFlag /> {r.reportedByMe ? "تم الإبلاغ" : "إبلاغ عن محتوى غير لائق"}
              </button>
          }
          </> :

        <>
            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
              <LuThumbsUp /> {r.helpfulCount} وجدوه مفيدًا
            </span>
            {!r.reply && !replying &&
          <button type="button" onClick={() => setReplying(true)} className="inline-flex items-center gap-1 font-bold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer">
                <LuReply /> الرد على المراجعة
              </button>
          }
          </>
        }
      </footer>
    </article>);

}