import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuArrowRight, LuClock3, LuCircleCheck, LuTriangleAlert, LuSend } from "react-icons/lu";
import OnboardingHeader from "../components/pro-onboarding/OnboardingHeader";
import VerificationBanner from "../components/pro-onboarding/VerificationBanner";
import SpecialtyStep from "../components/pro-onboarding/SpecialtyStep";
import ExperienceAreasStep from "../components/pro-onboarding/ExperienceAreasStep";
import DocumentsStep from "../components/pro-onboarding/DocumentsStep";
import ReviewSubmitStep from "../components/pro-onboarding/ReviewSubmitStep";
import LiveProCardPreview from "../components/pro-onboarding/LiveProCardPreview";
import NextStepsTimeline from "../components/pro-onboarding/NextStepsTimeline";
import HelpCard from "../components/pro-onboarding/HelpCard";
import { ErrorState, LoadingState } from "../components/common/States";
import { api, errorMessage } from "../lib/api";
import { useApi } from "../lib/useApi";
import { CITY_NAMES, formatDate } from "../config/locale";
import { MAX_INSPECTION_FEE } from "../config/specialties";

const fromServer = (d) => ({
  ...d,
  experienceYears: d.experienceYears || 1,
  city: CITY_NAMES.includes(d.city) ? d.city : "",
});

// الحقول اللي بتتبعت مع كل خطوة (الوثائق بتتحفظ لوحدها وقت الرفع)
const stepPayload = (step, f) => {
  if (step === 1) {
    return { ...(f.mainCategory && { mainCategory: f.mainCategory }), subSpecialties: f.subSpecialties, headline: f.headline, bio: f.bio };
  }
  if (step === 2) {
    return { experienceYears: f.experienceYears, inspectionFee: Number(f.inspectionFee) || 0, ...(f.city && { city: f.city, serviceAreas: f.serviceAreas }) };
  }
  return {};
};

// شروط الانتقال للخطوة التالية
const stepProblem = (step, f, onboarding) => {
  if (step === 1) {
    if (!f.mainCategory) return "اختر المجال المهني الرئيسي";
    if (!f.subSpecialties.length) return "اختر تخصصًا فرعيًا واحدًا على الأقل";
  }
  if (step === 2) {
    const fee = Number(f.inspectionFee);
    if (f.inspectionFee === "" || !(fee >= 0 && fee <= MAX_INSPECTION_FEE)) return `سعر الكشف من 0 إلى ${MAX_INSPECTION_FEE} ج.م`;
    if (!f.city) return "اختر المحافظة";
    if (!f.serviceAreas.length) return "اختر منطقة خدمة واحدة على الأقل";
  }
  if (step === 3 && !onboarding.documents.idCard) return "ارفع صورة بطاقة الرقم القومي للمتابعة";
  return "";
};

const StatusNotice = ({ tone, icon: Icon, title, children }) => (
  <section role="status" className={`rounded-3xl border p-5 flex gap-4 ${tone}`}>
    <Icon className="text-2xl shrink-0" />
    <div>
      <h2 className="font-extrabold">{title}</h2>
      <div className="text-sm mt-1 leading-relaxed">{children}</div>
    </div>
  </section>
);

// معالج اعتماد المهني (شاشة 6) — /pro/onboarding
export default function ProOnboarding({ user, onUserUpdate }) {
  const { data, loading, error, reload } = useApi("/api/pro/onboarding", "تعذر تحميل ملفك المهني");
  if (loading || error) {
    return (
      <div dir="rtl" className="min-h-[70vh] bg-[#F7F9FC] dark:bg-slate-950 px-4 py-10">
        <div className="max-w-3xl mx-auto">
          {loading ? <LoadingState text="جاري تحميل ملفك المهني..." /> : <ErrorState message={error} onRetry={reload} />}
        </div>
      </div>
    );
  }
  return <Wizard user={user} initial={data} onUserUpdate={onUserUpdate} />;
}

function Wizard({ user, initial, onUserUpdate }) {
  const [onboarding, setOnboarding] = useState(initial);
  const [form, setForm] = useState(() => fromServer(initial.data));
  const [step, setStep] = useState(initial.step);
  const [dirty, setDirty] = useState(false);
  const [terms, setTerms] = useState(initial.termsAccepted);
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState(null);
  const topRef = useRef(null);
  const shownRef = useRef(`${initial.step}-${initial.status}`);

  const { status, accountStatus, statusReason, sections, percent, goldBadge } = onboarding;
  const submitted = status === "submitted";
  const approved = ["active", "warning"].includes(accountStatus);

  // الرجوع لأول الخطوة عند التنقل (مش عند فتح الصفحة)
  useEffect(() => {
    const now = `${step}-${status}`;
    if (shownRef.current !== now) topRef.current?.scrollIntoView({ behavior: "smooth" });
    shownRef.current = now;
  }, [step, status]);

  const set = (patch) => {
    setForm((f) => ({ ...f, ...patch }));
    setDirty(true);
    setNotice(null);
  };

  // يحفظ الخطوة الحالية ثم ينتقل لـ next (أو يفضل مكانه لو next = step)
  const saveAnd = async (next, label) => {
    setBusy(label);
    setNotice(null);
    const fields = dirty || label === "next" ? stepPayload(step, form) : {};
    const res = await api("/api/pro/onboarding", { method: "PATCH", body: { ...fields, step: next } });
    setBusy("");
    if (!res.ok) {
      setNotice({ type: "error", text: res.status === 0 ? "تعذر الاتصال بالسيرفر، بياناتك لسه موجودة — حاول تاني" : errorMessage(res, "تعذر حفظ البيانات") });
      return;
    }
    setOnboarding(res.data.onboarding);
    setForm(fromServer(res.data.onboarding.data));
    setDirty(false);
    setStep(next);
    if (label === "draft") setNotice({ type: "ok", text: approved ? "تم حفظ التعديلات" : "تم حفظ المسودة، تقدر تكمّل في أي وقت" });
  };

  const next = () => {
    const problem = stepProblem(step, form, onboarding);
    if (problem) return setNotice({ type: "error", text: problem });
    saveAnd(step + 1, "next");
  };

  const submit = async () => {
    if (!terms) return setNotice({ type: "error", text: "لازم توافق على صحة البيانات والشروط والخصوصية" });
    setBusy("submit");
    setNotice(null);
    const res = await api("/api/pro/onboarding/submit", { method: "POST", body: { acceptTerms: true } });
    setBusy("");
    if (!res.ok) return setNotice({ type: "error", text: errorMessage(res, "تعذر إرسال الطلب") });
    setOnboarding(res.data.onboarding);
    setNotice({ type: "ok", text: res.data.message });
    onUserUpdate?.();
  };

  const ready = sections.specialty && sections.experience && sections.documents;

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 px-4 pt-6 pb-16">
      <div className="max-w-6xl mx-auto space-y-5">
        <OnboardingHeader
          step={submitted ? 4 : step}
          percent={percent}
          done={{ ...sections, submit: ["submitted", "approved"].includes(status) }}
          disabled={submitted || Boolean(busy)}
          onStep={(n) => n !== step && saveAnd(n, "nav")}
        />

        {submitted && (
          <StatusNotice tone="bg-sky-50 dark:bg-sky-500/10 border-sky-100 dark:border-sky-500/25 text-[#006591] dark:text-sky-400" icon={LuClock3} title="طلبك قيد المراجعة">
            استلمنا ملفك يوم {formatDate(onboarding.submittedAt)}، والرد خلال 24–48 ساعة. لحد ما يتم الاعتماد تقدر{" "}
            <Link to="/browse-orders" className="font-bold underline">تتصفح الطلبات</Link> من غير تقديم عروض.
          </StatusNotice>
        )}
        {approved && (
          <StatusNotice tone="bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/25 text-emerald-800 dark:text-emerald-300" icon={LuCircleCheck} title="حسابك معتمد">
            تقدر تعدّل بياناتك من هنا في أي وقت، والتعديلات بتظهر في{" "}
            <Link to={`/providers/${user._id}`} className="font-bold underline">ملفك العام</Link> بعد الحفظ.
          </StatusNotice>
        )}
        {!submitted && !approved && (status === "rejected" || statusReason) && (
          <StatusNotice tone="bg-rose-50 dark:bg-rose-500/10 border-rose-100 dark:border-rose-500/25 text-rose-800 dark:text-rose-300" icon={LuTriangleAlert} title="ملفك محتاج تعديل">
            {statusReason ? <>ملاحظات فريق المراجعة: <b>{statusReason}</b></> : "راجع بياناتك ووثائقك"} — عدّل المطلوب وابعت الملف تاني.
          </StatusNotice>
        )}

        <div className="grid lg:grid-cols-[1fr_320px] gap-5 items-start">
          <div ref={topRef} className="space-y-5 min-w-0 scroll-mt-20">
            {submitted ? (
              <ReviewSubmitStep onboarding={onboarding} onStep={null} />
            ) : (
              <>
                {step === 1 && <VerificationBanner />}
                {step === 1 && <SpecialtyStep form={form} set={set} done={sections.specialty && !dirty} />}
                {step === 2 && <ExperienceAreasStep form={form} set={set} done={sections.experience && !dirty} />}
                {step === 3 && <DocumentsStep documents={onboarding.documents} done={sections.documents} onChange={setOnboarding} />}
                {step === 4 && <ReviewSubmitStep onboarding={onboarding} onStep={(n) => saveAnd(n, "nav")} terms={terms} setTerms={setTerms} />}

                {notice && (
                  <p
                    role={notice.type === "error" ? "alert" : "status"}
                    className={`rounded-2xl px-4 py-3 text-sm font-bold ${notice.type === "error" ? "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400" : "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"}`}
                  >
                    {notice.text}
                  </p>
                )}

                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-4 flex flex-col-reverse sm:flex-row sm:items-center gap-2.5">
                  {step > 1 && (
                    <button
                      type="button"
                      disabled={Boolean(busy)}
                      onClick={() => saveAnd(step - 1, "nav")}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-300 cursor-pointer disabled:opacity-50"
                    >
                      <LuArrowRight /> السابق
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={Boolean(busy)}
                    onClick={() => saveAnd(step, "draft")}
                    className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm font-bold text-slate-700 dark:text-slate-300 cursor-pointer disabled:opacity-50 sm:ml-auto"
                  >
                    {busy === "draft" ? "جاري الحفظ..." : approved ? "حفظ" : "حفظ كمسودة ومتابعة لاحقًا"}
                  </button>
                  {step < 4 ? (
                    <button
                      type="button"
                      disabled={Boolean(busy)}
                      onClick={next}
                      className="inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-extrabold cursor-pointer disabled:opacity-50"
                    >
                      {busy === "next" ? "جاري الحفظ..." : "حفظ ومتابعة"} <LuArrowLeft />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={Boolean(busy) || !ready}
                      onClick={submit}
                      className="inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-extrabold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {busy === "submit" ? "جاري الإرسال..." : approved ? "تأكيد التحديث" : "إرسال للمراجعة"} <LuSend />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20">
            <LiveProCardPreview user={user} form={form} approved={approved} goldBadge={goldBadge} />
            {!approved && <NextStepsTimeline active={submitted ? 1 : 0} />}
            <HelpCard />
          </aside>
        </div>
      </div>
    </div>
  );
}
