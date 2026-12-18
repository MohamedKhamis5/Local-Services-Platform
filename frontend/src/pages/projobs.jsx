import { useState } from "react";
import { Link } from "react-router-dom";
import { LuBriefcase, LuRefreshCw } from "react-icons/lu";
import JobCard from "../components/pro-jobs/JobCard";
import Modal from "../components/khamis_components/shared/Modal";
import ImagePicker from "../components/khamis_components/shared/ImagePicker";
import { ErrorState } from "../components/common/States";
import { api, errorMessage } from "../lib/api";
import { useApi } from "../lib/useApi";
import { orderCode } from "../lib/orders";

const TABS = [
{ key: "all", name: "الكل" },
{ key: "scheduled", name: "مجدولة" },
{ key: "in_progress", name: "قيد التنفيذ" },
{ key: "completed", name: "مكتملة" },
{ key: "cancelled", name: "ملغية" }];



export default function ProJobs({ user }) {
  const { data, loading, error, reload } = useApi("/api/pro/jobs", "تعذر تحميل أعمالك");
  const jobs = data?.jobs || [];
  const counts = data?.counts || {};
  const [tab, setTab] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState("");
  const [completing, setCompleting] = useState(null);
  const [report, setReport] = useState("");
  const [responding, setResponding] = useState(null);
  const [response, setResponse] = useState({ text: "", images: [] });
  const [modalError, setModalError] = useState("");

  const flash = (text) => {
    setToast(text);
    setTimeout(() => setToast(""), 3500);
  };


  const act = async (job, path, body) => {
    setBusyId(job._id);
    const res = await api(`/api/pro/jobs/${job._id}/${path}`, { method: "PATCH", body });
    setBusyId(null);
    if (!res.ok) {
      flash(errorMessage(res));
      return false;
    }
    flash(res.data.message);
    reload();
    return true;
  };

  const start = (job) => {
    if (window.confirm(`تأكيد بدء العمل على "${job.title}"؟ سيظهر للعميل أنك وصلت.`)) {
      act(job, "start");
    }
  };

  const progress = (job, value, stageText) => act(job, "progress", { progress: value, stageText });

  const complete = async () => {
    const ok = await act(completing, "complete", { report: report.trim() });
    if (ok) {
      setCompleting(null);
      setReport("");
    }
  };

  const sendResponse = async () => {
    if (response.text.trim().length < 10) {
      setModalError("اكتب ردك في 10 أحرف على الأقل");
      return;
    }
    const fd = new FormData();
    fd.append("text", response.text.trim());
    response.images.forEach((img) => fd.append("evidence", img.file));
    const res = await api(`/api/disputes/${responding.dispute._id}/response`, { method: "POST", form: fd });
    if (!res.ok) {
      setModalError(errorMessage(res));
      return;
    }
    response.images.forEach((img) => URL.revokeObjectURL(img.url));
    setResponding(null);
    setResponse({ text: "", images: [] });
    flash(res.data.message);
    reload();
  };

  const shown = tab === "all" ? jobs : jobs.filter((j) => j.status === tab);

  return (
    <div dir="rtl" className="w-full min-w-0 overflow-x-clip bg-[#F7F9FC] dark:bg-slate-950 min-h-screen px-3 sm:px-4 py-4 sm:py-6">
      <div className="max-w-5xl mx-auto flex min-w-0 flex-col gap-4 sm:gap-5">
        <div className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 flex items-center justify-center text-2xl">
              <LuBriefcase />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 break-words">طلباتي — الأعمال المقبولة</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                أهلًا م. <bdi dir="auto">{[user?.fname, user?.lname].filter(Boolean).join(" ")}</bdi>، تابع زياراتك وحدّث نسبة الإنجاز ليتابعها العميل لحظيًا.
              </p>
            </div>
          </div>
          <div className="flex w-full sm:w-auto flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={reload}
              className="flex min-h-10 flex-1 sm:flex-none items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-600"
            >
              <LuRefreshCw /> تحديث
            </button>
            <Link
              to="/browse-orders"
              className="flex min-h-10 flex-1 sm:flex-none items-center justify-center px-3 sm:px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold"
            >
              تصفح طلبات جديدة
            </Link>
          </div>
        </div>

        <div className="min-w-0 -mx-3 px-3 flex flex-nowrap gap-2 overflow-x-auto sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
          {TABS.map((t) =>
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`shrink-0 whitespace-nowrap px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer ${
            tab === t.key ? "bg-[#00658f] dark:bg-[#0077a8] text-white" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"}`
            }
          >
              {t.name} ({counts[t.key] || 0})
            </button>
          )}
        </div>

        {toast &&
        <div className="bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400 text-sm font-semibold rounded-2xl px-4 py-3">{toast}</div>
        }

        {error ?
        <ErrorState message={error} onRetry={reload} /> :
        loading ?
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">جاري تحميل أعمالك...</div> :
        shown.length === 0 ?
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 text-center text-slate-600 dark:text-slate-400 text-sm">
            لا توجد أعمال في هذا القسم حاليًا.{" "}
            <Link to="/browse-orders" className="text-[#00658f] dark:text-sky-400 font-bold">
              قدّم عروضك على الطلبات المتاحة
            </Link>
          </div> :

        shown.map((job) =>
        <JobCard
          key={job._id}
          job={job}
          busy={busyId === job._id}
          onStart={start}
          onProgress={progress}
          onComplete={(j) => {
            setReport("");
            setCompleting(j);
          }}
          onRespond={(j) => {
            setModalError("");
            setResponding(j);
          }}
        />
        )
        }
      </div>

      {completing &&
      <Modal
        title={`إنهاء العمل — ${orderCode(completing._id)}`}
        subtitle="المبلغ يفضل محجوز لحد ما العميل يأكد الإنهاء، وبعدها يتحول لمحفظتك."
        onClose={() => setCompleting(null)}
      >
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">تقرير الزيارة (اختياري)</label>
          <textarea aria-label="تقرير الزيارة (اختياري)"
        rows={4}
        value={report}
        onChange={(e) => setReport(e.target.value)}
        maxLength={2000}
        placeholder="مثال: تم تغيير الجوان والمحبس واختبار الضغط، ومفيش أي تسريب."
        className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl p-3 text-sm outline-none resize-none"
        />
          <div className="flex gap-2 mt-4">
            <button
            type="button"
            disabled={busyId === completing._id}
            onClick={complete}
            className="flex-1 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
          >
              تأكيد إنهاء العمل
            </button>
            <button
            type="button"
            onClick={() => setCompleting(null)}
            className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-bold cursor-pointer"
          >
              إلغاء
            </button>
          </div>
        </Modal>
      }

      {responding &&
      <Modal
        title={`الرد على البلاغ ${responding.dispute.number}`}
        subtitle="ردك وأدلتك بتوصل لفريق الفض في مهارتي قبل الحكم في المبلغ المحجوز."
        onClose={() => setResponding(null)}
      >
          <p className="text-xs bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 rounded-xl p-3 mb-3 leading-relaxed">
            <b>شكوى العميل:</b> {responding.dispute.description}
          </p>
          <textarea
          rows={4}
          value={response.text}
          onChange={(e) => setResponse({ ...response, text: e.target.value })}
          maxLength={2000}
          aria-label="ردك على البلاغ"
          placeholder="اشرح ما حدث من جهتك..."
          className="w-full bg-slate-50 dark:bg-slate-800 rounded-xl p-3 text-sm outline-none resize-none mb-3"
        />
          <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">أدلة (فواتير، صور العمل بعد التسليم)</div>
          <ImagePicker
          items={response.images}
          onChange={(images) => setResponse({ ...response, images })}
          max={4}
          label="إضافة دليل"
        />
          {modalError && <p className="text-xs text-rose-700 dark:text-rose-400 mt-3">{modalError}</p>}
          <button
          type="button"
          onClick={sendResponse}
          className="w-full mt-4 py-3 rounded-xl bg-[#00658f] dark:bg-[#0077a8] hover:bg-[#00537a] dark:hover:bg-[#00537a] text-white text-sm font-bold cursor-pointer"
        >
            إرسال الرد
          </button>
        </Modal>
      }
    </div>);

}