/*
 * المكون (Component): ReviewsList
 * الوصف (Purpose): يحمل قائمة التقييمات ويرتبها ويقسمها ويتعامل مع مفيد والإبلاغ والرد.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /providers/:id, /reviews
 * نقاط مهمة للشرح (Key Notes): props: ReviewsList(endpoint,mode,loggedIn,showSummary)؛ hooks: useState, useApi؛ API: /api/reviews/${…}/helpful, /api/reviews/${…}/report, /api/reviews/${…}/reply؛ مكونات: ReviewItem, RatingSummary, Pagination, LoadingState, EmptyState, ErrorState؛ تفاعلات: onClick, onChange, onRetry, onHelpful.
 */
import { useState } from "react";
import { LuMessageSquareText } from "react-icons/lu";
import ReviewItem from "./ReviewItem";
import RatingSummary from "./RatingSummary";
import Pagination from "./Pagination";
import { LoadingState, EmptyState, ErrorState } from "../../common/States";
import { useApi } from "../../../lib/useApi";
import { api, errorMessage } from "../../../lib/api";
import { REVIEW_TABS, REVIEW_SORTS } from "../../../config/reviews";

const PER_PAGE = 5;



export default function ReviewsList({ endpoint, mode = "public", loggedIn, showSummary = true }) {
  const [tab, setTab] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const qs = new URLSearchParams({ tab, sort, page: String(page), limit: String(PER_PAGE) });
  const { data, loading, error, reload, setData } = useApi(`${endpoint}?${qs}`, "تعذر تحميل التقييمات");

  const patchItem = (id, patch) =>
  setData((d) => d && { ...d, items: d.items.map((r) => r.id === id ? { ...r, ...patch } : r) });
  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  };

  const onHelpful = async (id) => {
    const res = await api(`/api/reviews/${id}/helpful`, { method: "POST" });
    if (res.ok) patchItem(id, res.data);else
    flash(errorMessage(res, "تعذر تسجيل التصويت"));
  };
  const onReport = async (id) => {
    const reason = window.prompt("سبب الإبلاغ (اختياري):", "محتوى غير لائق");
    if (reason === null) return;
    const res = await api(`/api/reviews/${id}/report`, { method: "POST", body: { reason } });
    if (res.ok || res.status === 409) patchItem(id, { reportedByMe: true });
    flash(errorMessage(res, res.ok ? res.data.message : "تعذر إرسال البلاغ"));
  };
  const onReply = async (id, text) => {
    const res = await api(`/api/reviews/${id}/reply`, { method: "POST", body: { text } });
    if (!res.ok) return errorMessage(res, "تعذر نشر الرد");
    patchItem(id, { reply: res.data.reply });
    flash("تم نشر ردك");
    return null;
  };

  const summary = data?.summary;
  const counts = { all: summary?.count, photos: summary?.withPhotos };

  return (
    <div className="space-y-6">
      {showSummary && summary && <RatingSummary summary={summary} />}

      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="تصفية المراجعات">
            {REVIEW_TABS.map((t) =>
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => {
                setTab(t.key);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
              tab === t.key ? "bg-[#006591] dark:bg-[#0077a8] text-white" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`
              }
            >
                {t.label}
                {counts[t.key] != null && ` (${counts[t.key]})`}
              </button>
            )}
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            ترتيب:
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
            >
              {REVIEW_SORTS.map((s) =>
              <option key={s.key} value={s.key}>{s.label}</option>
              )}
            </select>
          </label>
        </div>

        {notice &&
        <p role="status" className="mt-4 text-xs font-bold text-[#006591] dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10 rounded-xl px-3 py-2">
            {notice}
          </p>
        }

        {loading && !data ?
        <LoadingState text="جاري تحميل التقييمات..." /> :
        error ?
        <ErrorState message={error} onRetry={reload} className="mt-4" /> :
        !data.items.length ?
        <EmptyState
          icon={LuMessageSquareText}
          className="mt-4 border-0"
          title={tab === "all" ? "لا توجد تقييمات بعد" : "لا توجد تقييمات في هذا التبويب"}
          text={
          tab === "all" ?
          mode === "owner" ?
          "أول ما عملاءك يقيّموا الشغل بعد ما يخلص، تقييماتهم هتظهر هنا وتقدر ترد عليها." :
          "التقييمات بتظهر بعد ما العميل يستلم الشغل ويأكد الدفع." :
          "جرّب تبويب \"الكل\"."
          }
        /> :

        <div className={loading ? "opacity-60 transition-opacity" : ""}>
            {data.items.map((r) =>
          <ReviewItem key={r.id} review={r} mode={mode} loggedIn={loggedIn} onHelpful={onHelpful} onReport={onReport} onReply={onReply} />
          )}
            <div className="pt-4">
              <Pagination page={data.page} pages={data.pages} total={data.total} perPage={PER_PAGE} unit="تقييم" onChange={setPage} />
            </div>
          </div>
        }
      </section>
    </div>);

}