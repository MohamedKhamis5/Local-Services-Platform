/*
 * المكون (Component): DocumentsStep
 * الوصف (Purpose): يدير رفع مستندات الهوية والخبرة ومعاينة الملفات وإزالة كل مستند.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: DocumentsStep(documents,done,onChange)؛ hooks: useState؛ API: /api/pro/documents, /api/pro/documents/${…}؛ مكونات: StepCard, FileDropzone؛ تفاعلات: onPick, onDelete.
 */
import { useState } from "react";
import { LuLock } from "react-icons/lu";
import StepCard from "./StepCard";
import FileDropzone from "../../common/FileDropzone";
import { api, errorMessage } from "../../../lib/api";
import { fileUrl } from "../../../config/locale";

const ACCEPT = "image/png, image/jpeg, application/pdf";
const HINT = "PNG أو JPG أو PDF — حتى 10 ميجا";
const DOCS = [
{ key: "idCard", title: "صورة بطاقة الرقم القومي", badge: { text: "إلزامي للاعتماد", cls: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400" } },
{ key: "license", title: "وثيقة العمل الحر أو شهادة اعتماد", badge: { text: "اختياري — يمنحك الشارة الذهبية", cls: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" } }];



export default function DocumentsStep({ documents, done, onChange }) {
  const [busy, setBusy] = useState("");
  const [errors, setErrors] = useState({});

  const run = async (key, path, options, fallback) => {
    setBusy(key);
    setErrors((e) => ({ ...e, [key]: "" }));
    const res = await api(path, options);
    setBusy("");
    if (!res.ok) return setErrors((e) => ({ ...e, [key]: errorMessage(res, fallback) }));
    onChange(res.data.onboarding);
  };
  const upload = (key, file) => {
    const form = new FormData();
    form.append("type", key);
    form.append("file", file);
    run(key, "/api/pro/documents", { method: "POST", form }, "تعذر رفع الملف");
  };
  const remove = (key) => {
    if (window.confirm("حذف الملف المرفوع؟")) run(key, `/api/pro/documents/${key}`, { method: "DELETE" }, "تعذر حذف الملف");
  };

  return (
    <StepCard n={3} title="توثيق الهوية والوثائق" text="ارفع صورة واضحة والبيانات فيها مقروءة" done={done} pendingText="إلزامي للاعتماد">
      {DOCS.map((d) =>
      <FileDropzone
        key={d.key}
        id={d.key}
        title={d.title}
        hint={HINT}
        accept={ACCEPT}
        badge={<span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${d.badge.cls}`}>{d.badge.text}</span>}
        doc={documents[d.key]}
        viewUrl={fileUrl(`api/pro/documents/${d.key}`)}
        busy={busy === d.key}
        disabled={Boolean(busy) && busy !== d.key}
        error={errors[d.key]}
        onPick={(file) => upload(d.key, file)}
        onDelete={() => remove(d.key)}
      />
      )}
      <p className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 rounded-2xl bg-slate-50 dark:bg-slate-800 p-4">
        <LuLock className="text-[#006591] dark:text-sky-400 shrink-0 mt-0.5" />
        الوثائق مش بتظهر في ملفك العام ولا للعملاء، وبتتفتح ليك ولفريق المراجعة بس.
      </p>
    </StepCard>);

}