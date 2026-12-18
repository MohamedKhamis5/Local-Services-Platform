/*
 * المكون (Component): ReviewSubmitStep
 * الوصف (Purpose): يعرض مراجعة بيانات التأهيل ويتيح تعديل الخطوات وقبول الشروط.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: ReviewSubmitStep(onboarding,onStep,terms,setTerms)؛ مكونات: StepCard؛ تفاعلات: onClick, onEdit, onChange.
 */
import { Link } from "react-router-dom";
import { LuPencil, LuCircleAlert } from "react-icons/lu";
import StepCard from "./StepCard";
import { categoryLabel } from "../../../config/categories";
import { formatMoney } from "../../../config/locale";

const Row = ({ label, children }) =>
<div className="flex flex-col sm:flex-row sm:gap-4 py-2 text-sm">
    <dt className="text-slate-600 dark:text-slate-400 sm:w-36 shrink-0 text-xs sm:text-sm">{label}</dt>
    <dd className="font-semibold text-slate-800 dark:text-slate-200 min-w-0 break-words">{children || "—"}</dd>
  </div>;


const Section = ({ title, ok, onEdit, children }) =>
<div className="rounded-2xl border border-slate-100 dark:border-slate-800 p-4">
    <div className="flex items-center justify-between gap-2 mb-1">
      <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">{title}</h3>
      {onEdit &&
    <button type="button" onClick={onEdit} className="inline-flex items-center gap-1 text-xs font-bold text-[#006591] dark:text-sky-400 hover:underline cursor-pointer">
          <LuPencil /> تعديل
        </button>
    }
    </div>
    {!ok &&
  <p className="flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-400 mb-1">
        <LuCircleAlert /> القسم ده لسه ناقص بيانات
      </p>
  }
    <dl className="divide-y divide-slate-50 dark:divide-slate-800">{children}</dl>
  </div>;



export default function ReviewSubmitStep({ onboarding, onStep, terms, setTerms }) {
  const { data: d, documents, sections } = onboarding;
  const edit = (n) => onStep && (() => onStep(n));
  return (
    <StepCard
      n={4}
      title={onStep ? "مراجعة وتأكيد الإرسال" : "البيانات المُرسلة"}
      text={onStep ? "راجع بياناتك قبل ما تبعتها لفريق مهارتي" : "نسخة من ملفك زي ما وصلت لفريق المراجعة"}
      done={sections.specialty && sections.experience && sections.documents}
    >
      <div className="space-y-4">
        <Section title="التخصص والمهنة" ok={sections.specialty} onEdit={edit(1)}>
          <Row label="المجال الرئيسي">{d.mainCategory && categoryLabel(d.mainCategory)}</Row>
          <Row label="التخصصات الفرعية">{d.subSpecialties.join("، ")}</Row>
          {d.headline && <Row label="عنوان الملف">{d.headline}</Row>}
          {d.bio && <Row label="النبذة">{d.bio}</Row>}
        </Section>
        <Section title="الخبرة ونطاق الخدمة" ok={sections.experience} onEdit={edit(2)}>
          <Row label="سنوات الخبرة">{d.experienceYears ? `${d.experienceYears} سنة` : ""}</Row>
          <Row label="سعر الكشف">{d.inspectionFee ? formatMoney(d.inspectionFee) : "مجاني"}</Row>
          <Row label="مناطق الخدمة">{d.serviceAreas.length ? `${d.city}: ${d.serviceAreas.join("، ")}` : d.city}</Row>
        </Section>
        <Section title="الوثائق" ok={sections.documents} onEdit={edit(3)}>
          <Row label="بطاقة الرقم القومي">{documents.idCard ? "تم الرفع" : "لم تُرفع"}</Row>
          <Row label="وثيقة الاعتماد">{documents.license ? "تم الرفع" : "لم تُرفع (اختيارية)"}</Row>
        </Section>
      </div>
      {onStep &&
      <label className="flex items-start gap-3 rounded-2xl bg-sky-50/60 dark:bg-sky-500/10 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed cursor-pointer">
          <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="w-4 h-4 mt-1 accent-[#006591] dark:accent-sky-500 shrink-0" />
          <span>
            أقر بأن كل البيانات والوثائق صحيحة وتخصني، وأوافق على{" "}
            <Link to="/terms" target="_blank" rel="noopener noreferrer" className="font-bold text-[#006591] dark:text-sky-400 hover:underline">الشروط والأحكام والخصوصية</Link>.
          </span>
        </label>
      }
    </StepCard>);

}