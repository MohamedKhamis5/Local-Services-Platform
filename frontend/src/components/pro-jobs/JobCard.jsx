import { useState } from "react";
import {
  LuPhone,
  LuMapPin,
  LuCalendar,
  LuShieldCheck,
  LuPlay,
  LuFlagTriangleRight,
  LuCircleCheck,
  LuTriangleAlert,
  LuWallet,
} from "react-icons/lu";
import { getCategory } from "../../config/categories";
import { PAYMENT_STATUS, formatMoney, formatDate, timeAgo } from "../../config/locale";
import { DISPUTE_CATEGORIES, DISPUTE_STATUS } from "../../config/disputes";
import { orderCode } from "../../lib/orders";
import { hasPoint } from "../../lib/addresses";

const STATUS = {
  scheduled: { text: "مجدول — بانتظار زيارتك", cls: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  in_progress: { text: "قيد التنفيذ", cls: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400" },
  completed: { text: "مكتمل", cls: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  cancelled: { text: "ملغي", cls: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400" },
};

const STEPS = [25, 50, 75, 90];

// كارت عمل مقبول للمهني مع أزرار دورة التنفيذ
export default function JobCard({ job, busy, onStart, onProgress, onComplete, onRespond }) {
  const cat = getCategory(job.category);
  const status = STATUS[job.status] || STATUS.scheduled;
  const payment = PAYMENT_STATUS[job.paymentStatus] || PAYMENT_STATUS.none;
  const [progress, setProgress] = useState(
    STEPS.find((s) => s > (job.progress || 0)) || 90
  );
  const [stage, setStage] = useState("");

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${cat.color}`}>
            <cat.icon />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1">
              <span className="font-bold text-[#00658f] dark:text-sky-400">{orderCode(job._id)}</span>
              <span className={`px-2.5 py-0.5 rounded-full font-bold ${status.cls}`}>{status.text}</span>
              <span className={`px-2.5 py-0.5 rounded-full font-bold ${payment.cls}`}>{payment.text}</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{job.title}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">{cat.label}</p>
          </div>
        </div>

        <div className="bg-[#F0F3FF] dark:bg-slate-800 rounded-xl px-4 py-2 text-center">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">صافي ربحك</div>
          <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">{formatMoney(job.netEarning)}</div>
          <div className="text-[10px] text-slate-600 dark:text-slate-400">من {formatMoney(job.finalPrice)}</div>
        </div>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{job.description}</p>

      {/* بيانات العميل تظهر بعد قبول العرض */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-300">
        <div className="bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5">
          <div className="text-[10px] text-slate-600 dark:text-slate-400 mb-0.5">العميل</div>
          <div className="font-bold text-slate-800 dark:text-slate-200">{job.customer?.name || "عميل مهارتي"}</div>
          {job.customer?.phone && job.status !== "cancelled" && (
            <a href={`tel:${job.customer.phone}`} dir="ltr" className="inline-flex items-center gap-1 text-[#00658f] dark:text-sky-400 font-bold mt-0.5">
              <LuPhone /> {job.customer.phone}
            </a>
          )}
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5">
          <div className="text-[10px] text-slate-600 dark:text-slate-400 mb-0.5">العنوان</div>
          <div className="flex items-start gap-1 font-semibold text-slate-700 dark:text-slate-300">
            <LuMapPin className="mt-0.5 shrink-0 text-[#00658f] dark:text-sky-400" />
            <span>
              {job.location}
              {job.addressSnapshot?.details && <span className="block text-[10px] text-slate-600 dark:text-slate-400">{job.addressSnapshot.details}</span>}
              {hasPoint(job.addressSnapshot) && job.status !== "cancelled" && (
                <a
                  href={`https://www.openstreetmap.org/?mlat=${job.addressSnapshot.lat}&mlon=${job.addressSnapshot.lng}#map=17/${job.addressSnapshot.lat}/${job.addressSnapshot.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#00658f] dark:text-sky-400 font-bold hover:underline"
                >
                  افتح الموقع على الخريطة
                </a>
              )}
            </span>
          </div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5">
          <div className="text-[10px] text-slate-600 dark:text-slate-400 mb-0.5">الموعد والضمان</div>
          <div className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            <LuCalendar className="text-[#00658f] dark:text-sky-400" />
            {formatDate(job.date, { weekday: "long", day: "numeric", month: "short" })} — {job.offer?.visitTime || job.time}
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <LuShieldCheck className="text-emerald-600 dark:text-emerald-400" /> ضمان {job.warrantyDays || job.offer?.warranty || 0} يوم
          </div>
        </div>
      </div>

      {["in_progress", "completed"].includes(job.status) && (
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-600 dark:text-slate-300">{job.stageText || "جاري التنفيذ"}</span>
            <span className="font-bold text-[#00658f] dark:text-sky-400">{job.progress || 0}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-2 rounded-full bg-[#00658f] dark:bg-sky-500" style={{ width: `${job.progress || 0}%` }} />
          </div>
          {job.startedAt && (
            <div className="text-[10px] text-slate-600 dark:text-slate-400 mt-1">بدأ العمل {timeAgo(job.startedAt)}</div>
          )}
        </div>
      )}

      {job.dispute && (
        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/25 rounded-2xl p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span className="flex items-center gap-1.5 font-extrabold text-rose-700 dark:text-rose-400">
              <LuTriangleAlert />
              بلاغ {job.dispute.number}: {DISPUTE_CATEGORIES[job.dispute.category]}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold ${DISPUTE_STATUS[job.dispute.status]?.cls}`}>
              {DISPUTE_STATUS[job.dispute.status]?.text}
            </span>
          </div>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{job.dispute.description}</p>
          {job.dispute.response?.text ? (
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              <b>ردك:</b> {job.dispute.response.text}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => onRespond(job)}
              className="mt-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
            >
              الرد على البلاغ وإرفاق أدلة
            </button>
          )}
        </div>
      )}

      {/* أزرار دورة التنفيذ */}
      {job.status === "scheduled" && (
        <button
          type="button"
          disabled={busy}
          onClick={() => onStart(job)}
          className="self-start flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold cursor-pointer disabled:opacity-60"
        >
          <LuPlay />
          وصلت — بدء العمل
        </button>
      )}

      {job.status === "in_progress" && (
        <div className="flex flex-col gap-3 bg-[#F0F3FF] dark:bg-slate-800 rounded-2xl p-4">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-300">تحديث نسبة الإنجاز للعميل</div>
          <div className="flex flex-wrap gap-2">
            {STEPS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setProgress(s)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  progress === s ? "bg-[#00658f] dark:bg-[#0077a8] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                }`}
              >
                {s}%
              </button>
            ))}
          </div>
          <input
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            maxLength={120}
            aria-label="وصف المرحلة الحالية"
            placeholder="وصف المرحلة الحالية (اختياري): مثال تم تغيير المحبس وجاري الاختبار"
            className="bg-white dark:bg-slate-900 rounded-xl px-4 py-2.5 text-xs outline-none"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => onProgress(job, progress, stage).then((ok) => ok && setStage(""))}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 text-[#00658f] dark:text-sky-400 border border-sky-200 dark:border-sky-500/25 text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              حفظ التحديث
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onComplete(job)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              <LuFlagTriangleRight />
              إنهاء العمل
            </button>
          </div>
        </div>
      )}

      {job.status === "completed" && (
        <div className="flex items-center gap-2 text-xs font-bold">
          {job.paymentStatus === "released" ? (
            <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
              <LuWallet /> تم تحويل المستحقات لمحفظتك
            </span>
          ) : job.paymentStatus === "refunded" ? (
            <span className="text-rose-700 dark:text-rose-400">تم استرداد المبلغ للعميل بقرار الإدارة</span>
          ) : (
            <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
              <LuCircleCheck /> تم الإنهاء — بانتظار تأكيد العميل لتحويل المستحقات
            </span>
          )}
        </div>
      )}
    </div>
  );
}
