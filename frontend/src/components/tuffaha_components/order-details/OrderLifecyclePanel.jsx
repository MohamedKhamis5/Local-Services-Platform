/*
 * المكون (Component): OrderLifecyclePanel
 * الوصف (Purpose): يعرض مراحل الطلب وحالته الحالية ضمن مسار زمني.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders/:id
 * نقاط مهمة للشرح (Key Notes): props: OrderLifecyclePanel(order,onConfirm,onReport)؛ تفاعلات: onClick.
 */
import { LuFlag, LuCircleCheckBig, LuTriangleAlert, LuClipboardCheck } from "react-icons/lu";
import { PAYMENT_STATUS, timeAgo, formatMoney } from "../../../config/locale";
import { DISPUTE_STATUS, DISPUTE_DECISIONS } from "../../../config/disputes";


const steps = [
{ key: "scheduled", label: "تأكيد الحجز" },
{ key: "in_progress", label: "وصول الفني وبدء العمل" },
{ key: "completed", label: "إنهاء العمل" },
{ key: "confirmed", label: "تأكيدك وتحويل المستحقات" }];


export default function OrderLifecyclePanel({ order, onConfirm, onReport }) {
  if (!["scheduled", "in_progress", "completed"].includes(order.status)) return null;

  const reached = {
    scheduled: true,
    in_progress: ["in_progress", "completed"].includes(order.status),
    completed: order.status === "completed",
    confirmed: order.paymentStatus === "released"
  };
  const payment = PAYMENT_STATUS[order.paymentStatus];
  const dispute = order.dispute;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">متابعة تنفيذ الطلب</h2>
        {payment &&
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${payment.cls}`}>
            {payment.text} — {formatMoney(order.finalPrice)}
          </span>
        }
      </div>

      <ol className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {steps.map((s, i) =>
        <li
          key={s.key}
          className={`rounded-2xl px-3 py-3 text-xs font-bold border ${
          reached[s.key] ?
          "bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/25 text-[#025988] dark:text-sky-400" :
          "bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700/60 text-slate-600 dark:text-slate-400"}`
          }
        >
            <span className="block text-[10px] font-normal mb-0.5">الخطوة {i + 1}</span>
            {s.label}
          </li>
        )}
      </ol>

      {order.status === "in_progress" &&
      <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="font-bold text-slate-600 dark:text-slate-300">{order.stageText || "جاري التنفيذ"}</span>
            <span className="font-extrabold text-[#0369a1] dark:text-sky-400">{order.progress || 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-[#0284c7] dark:bg-sky-500" style={{ width: `${order.progress || 0}%` }} />
          </div>
          {order.startedAt &&
        <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">بدأ الفني العمل {timeAgo(order.startedAt)}</p>
        }
        </div>
      }

      {order.status === "completed" && order.visitReport &&
      <div className="mb-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <span className="flex items-center gap-1.5 font-extrabold text-slate-800 dark:text-slate-200 mb-1">
            <LuClipboardCheck /> تقرير الزيارة من الفني
          </span>
          {order.visitReport}
        </div>
      }

      {dispute &&
      <div className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/25 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-400">
            <LuTriangleAlert />
            بلاغ {dispute.number}
            {dispute.decision && ` — ${DISPUTE_DECISIONS[dispute.decision]}`}
          </span>
          <span className={`px-2.5 py-0.5 rounded-full font-bold ${DISPUTE_STATUS[dispute.status]?.cls}`}>
            {DISPUTE_STATUS[dispute.status]?.text}
          </span>
        </div>
      }

      <div className="flex flex-wrap items-center gap-2">
        {order.canConfirm &&
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
        >
            <LuCircleCheckBig /> تأكيد إنهاء العمل
          </button>
        }
        {order.canReport &&
        <button
          type="button"
          onClick={onReport}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/25 text-rose-700 dark:text-rose-400 text-xs font-bold cursor-pointer"
        >
            <LuFlag /> الإبلاغ عن مشكلة
          </button>
        }
      </div>
    </section>);

}