/*
 * المكون (Component): AdminDisputes
 * الوصف (Purpose): يعرض النزاعات للإدارة، ويتيح تصفية الحالات وفتح التفاصيل وتحديثها.
 * المسؤول (Owner): شتيه
 * الصفحة (Page): /admin/disputes
 * نقاط مهمة للشرح (Key Notes): hooks: useApi, useState؛ API: /api/admin/disputes/${…}, /api/admin/disputes/${…}/status, /api/admin/users/${…}/status, /api/admin/disputes/${…}/resolve, /api/admin/disputes؛ مكونات: AdminBar, ErrorState؛ تفاعلات: onClick, onChange, onRetry, onClose.
 */
import { useState } from "react";
import {
  LuShieldAlert,
  LuCircleCheck,
  LuClock,
  LuTriangleAlert,
  LuGavel,
  LuX,
  LuRefreshCw } from
"react-icons/lu";
import AdminBar from "../shared/adminbar.jsx";
import { ErrorState } from "../../common/States";
import { api, errorMessage } from "../../../lib/api";
import { useApi } from "../../../lib/useApi";
import { fileUrl, formatMoney, formatDate, timeAgo } from "../../../config/locale";
import { DISPUTE_STATUS, DISPUTE_DECISIONS } from "../../../config/disputes";
import "../shared/admindashboard.css";

const TABS = [
{ key: "all", label: "الكل" },
{ key: "open", label: "جديدة" },
{ key: "investigating", label: "قيد التحقيق" },
{ key: "awaiting_parties", label: "بانتظار الطرفين" },
{ key: "resolved", label: "تم الفصل" }];


const Evidence = ({ list }) =>
list?.length ?
<div className="flex flex-wrap gap-2 mt-2">
      {list.map((src) =>
  <a key={src} href={fileUrl(src)} target="_blank" rel="noopener noreferrer">
          <img loading="lazy" decoding="async" src={fileUrl(src)} alt="دليل" className="w-20 h-16 object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
        </a>
  )}
    </div> :

<p className="text-[11px] text-slate-600 dark:text-slate-400 mt-2">لا توجد أدلة مرفقة</p>;



const DisputeDetails = ({ id, onClose, onChanged }) => {
  const { data, error: loadError, reload } = useApi(`/api/admin/disputes/${id}`, "تعذر تحميل البلاغ");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (path, body, confirmText) => {
    if (confirmText && !window.confirm(confirmText)) return;
    setBusy(true);
    setError("");
    const res = await api(path, { method: "PATCH", body });
    setBusy(false);
    if (!res.ok) {
      setError(errorMessage(res));
      return;
    }
    reload();
    onChanged(res.data.message);
  };

  const d = data?.dispute;
  const resolved = d?.status === "resolved";

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={onClose}>
      <div
        dir="rtl"
        className="card w-full max-w-3xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold text-[#006699] dark:text-sky-400">
              {d?.number} • طلب {d?.orderCode}
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{d?.categoryText || "تحميل..."}</h2>
          </div>
          <button type="button" onClick={onClose}
          aria-label="إغلاق" className="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer">
            <LuX />
          </button>
        </div>

        {(error || loadError) && <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 rounded-xl px-3 py-2">{error || loadError}</p>}

        {data &&
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <div className="chip p-3">
                <div className="text-slate-600 dark:text-slate-400">مبلغ الضمان المحتجز</div>
                <b className="text-base text-slate-900 dark:text-slate-100">{formatMoney(d.escrowAmount)}</b>
              </div>
              <div className="chip p-3">
                <div className="text-slate-600 dark:text-slate-400">الطلب</div>
                <b>{data.order?.title}</b>
              </div>
              <div className="chip p-3">
                <div className="text-slate-600 dark:text-slate-400">موعد الزيارة</div>
                <b>{formatDate(data.order?.date)} {data.order?.time}</b>
              </div>
              <div className="chip p-3">
                <div className="text-slate-600 dark:text-slate-400">الضمان الذهبي</div>
                <b className={data.order?.warrantyActive ? "text-emerald-700 dark:text-emerald-400" : "text-slate-600 dark:text-slate-400"}>
                  {data.order?.warrantyDays ? `ضمان ${data.order.warrantyDays} يوم ${data.order.warrantyActive ? "مفعّل" : "منتهي"}` : "بدون ضمان"}
                </b>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="chip p-4">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">العميل (مقدم البلاغ)</div>
                <div className="font-extrabold text-slate-900 dark:text-slate-100">
                  {data.customer?.name} {data.customer?.verified && <span className="text-[10px] text-emerald-700 dark:text-emerald-400">• موثق</span>}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{d.description}</p>
                <Evidence list={d.evidence} />
              </div>
              <div className="chip p-4">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">المهني (المشكو بحقه)</div>
                <div className="font-extrabold text-slate-900 dark:text-slate-100">
                  {data.provider?.name}{" "}
                  <span className="text-[10px] text-slate-600 dark:text-slate-400">★ {Number(data.provider?.rating || 0).toFixed(1)}</span>
                </div>
                {d.response?.text ?
              <>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">{d.response.text}</p>
                    <Evidence list={d.response.evidence} />
                  </> :

              <p className="text-xs text-amber-700 dark:text-amber-400 mt-2">لم يرد المهني بعد</p>
              }
              </div>
            </div>

            <div className="chip p-4 text-xs text-slate-600 dark:text-slate-300">
              <div className="font-extrabold text-slate-800 dark:text-slate-200 mb-1">تقرير التحقق التلقائي</div>
              <ul className="list-disc pr-5 space-y-0.5">
                {data.report.map((line) =>
              <li key={line}>{line}</li>
              )}
              </ul>
            </div>

            {resolved ?
          <div className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-xl p-4 text-sm">
                <b>تم الفصل:</b> {DISPUTE_DECISIONS[d.decision]}
                {d.adminNotes && <p className="text-xs mt-1">ملاحظات: {d.adminNotes}</p>}
              </div> :

          <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {["investigating", "awaiting_parties"].map((st) =>
              <button
                key={st}
                type="button"
                disabled={busy || d.status === st}
                onClick={() => run(`/api/admin/disputes/${id}/status`, { status: st })}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer disabled:opacity-50"
              >
                      نقل إلى: {DISPUTE_STATUS[st].text}
                    </button>
              )}
                  {data.provider && data.provider.status !== "suspended" &&
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                run(
                  `/api/admin/users/${data.provider.id}/status`,
                  { status: "suspended", reason: `للتحقيق في البلاغ ${d.number}` },
                  `إيقاف حساب ${data.provider.name} مؤقتًا للتحقيق؟`
                )
                }
                className="px-3 py-2 rounded-xl text-xs font-bold bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 cursor-pointer disabled:opacity-50"
              >
                      إيقاف حساب الفني مؤقتًا للتحقيق
                    </button>
              }
                </div>

                <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              aria-label="ملاحظات التدقيق الداخلي"
              placeholder="ملاحظات التدقيق الداخلي (تظهر للطرفين مع الحكم)"
              className="chip p-3 text-sm outline-none resize-none"
            />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <button
                type="button"
                disabled={busy}
                onClick={() =>
                run(`/api/admin/disputes/${id}/resolve`, { decision: "refund_customer", notes }, "استرداد كامل المبلغ للعميل؟")
                }
                className="py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                    استرداد كامل للعميل ({formatMoney(d.escrowAmount)})
                  </button>
                  <button
                type="button"
                disabled={busy}
                onClick={() =>
                run(`/api/admin/disputes/${id}/resolve`, { decision: "release_to_pro", notes }, "صرف المبلغ للفني؟")
                }
                className="py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                    صرف المبلغ للفني
                  </button>
                  <button
                type="button"
                disabled={busy}
                onClick={() =>
                run(`/api/admin/disputes/${id}/resolve`, { decision: "split", notes }, "تسوية ودية بقسمة المبلغ 50% لكل طرف؟")
                }
                className="py-3 rounded-xl bg-[#006699] dark:bg-[#0077a8] hover:bg-[#00557f] dark:hover:bg-[#00557f] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                    تسوية ودية (50% لكل طرف)
                  </button>
                </div>
              </div>
          }
          </>
        }
      </div>
    </div>);

};

export default function AdminDisputes() {
  const { data: loaded, loading, error, reload } = useApi("/api/admin/disputes", "تعذر تحميل البلاغات");
  const data = loaded || { disputes: [], counts: {}, stats: {} };
  const [filter, setFilter] = useState("all");
  const [picked, setPicked] = useState(null);
  const [toast, setToast] = useState("");

  const shown = data.disputes.filter((d) => filter === "all" ? true : d.status === filter);

  return (
    <div
      dir="rtl"
      className="adminPage min-h-screen p-3 sm:p-4 flex flex-col lg:flex-row gap-4 lg:items-start text-slate-800 dark:text-slate-200"
    >
      <AdminBar active="disputes" />

      <main className="w-full flex-1 min-w-0 flex flex-col gap-4">
        <div className="card p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              إدارة النزاعات والشكاوى
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              مراجعة البلاغات بين العملاء والفنيين والحكم في المبالغ المحجوزة وفق سياسة الضمان.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center w-full sm:w-auto">
            <div className="chip px-4 py-2">
              <div className="text-[10px] text-slate-600 dark:text-slate-400">نزاعات مفتوحة</div>
              <b className="text-lg text-slate-900 dark:text-slate-100">{data.stats.open || 0}</b>
            </div>
            <div className="chip px-4 py-2">
              <div className="text-[10px] text-slate-600 dark:text-slate-400">عاجلة تحتاج بت</div>
              <b className="text-lg text-red-600 dark:text-red-400">{data.stats.urgent || 0}</b>
            </div>
            <div className="chip px-4 py-2">
              <div className="text-[10px] text-slate-600 dark:text-slate-400">متوسط الإغلاق</div>
              <b className="text-sm text-[#006699] dark:text-sky-400">{data.stats.avgClose || "—"}</b>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-nowrap overflow-x-auto scrollbar-hide items-center gap-2 pb-1">
            {TABS.map((t) =>
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              filter === t.key ?
              "bg-[#006699] dark:bg-[#0077a8] text-white" :
              "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}`
              }
            >
                {t.label} ({data.counts[t.key] || 0})
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={reload}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            <LuRefreshCw /> تحديث
          </button>
        </div>

        {error && <ErrorState message={error} onRetry={reload} />}
        {toast && <div className="card p-3 text-sm text-[#006699] dark:text-sky-400">{toast}</div>}

        <div className="grid grid-cols-1 gap-3">
          {loading && <div className="card p-8 text-center text-sm text-slate-600 dark:text-slate-400">جاري تحميل البلاغات...</div>}
          {!loading && !error && shown.length === 0 &&
          <div className="card p-8 text-center text-sm text-slate-600 dark:text-slate-400">لا توجد بلاغات في هذا القسم</div>
          }
          {shown.map((item) =>
          <div
            key={item._id}
            className="card p-5 flex flex-wrap items-center justify-between gap-4"
          >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold text-[#006699] dark:text-sky-400">{item.number}</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">• طلب {item.orderCode}</span>
                  {item.severity === "urgent" && item.status !== "resolved" &&
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400">
                      <LuTriangleAlert /> عاجل
                    </span>
                }
                  <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${DISPUTE_STATUS[item.status]?.cls}`}
                >
                    {item.status === "resolved" ? <LuCircleCheck /> : <LuClock />}
                    {DISPUTE_STATUS[item.status]?.text}
                  </span>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">{item.categoryText}</span>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.description}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  العميل: <strong>{item.customerName}</strong> — الفني:{" "}
                  <strong>{item.providerName}</strong> • {formatMoney(item.escrowAmount)} ({timeAgo(item.createdAt)})
                </p>
                {item.decisionText &&
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">الحكم: {item.decisionText}</p>
              }
              </div>

              <button
              type="button"
              onClick={() => setPicked(item._id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
              item.status === "resolved" ?
              "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600" :
              "bg-emerald-700 hover:bg-emerald-800 text-white"}`
              }
            >
                {item.status === "resolved" ? <LuShieldAlert /> : <LuGavel />}
                <span>{item.status === "resolved" ? "عرض التفاصيل" : "مراجعة وإصدار الحكم"}</span>
              </button>
            </div>
          )}
        </div>
      </main>

      {picked &&
      <DisputeDetails
        id={picked}
        onClose={() => setPicked(null)}
        onChanged={(message) => {
          if (message) setToast(message);
          reload();
        }}
      />
      }
    </div>);

}