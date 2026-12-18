import { Link } from "react-router-dom";
import { LuShieldCheck, LuCircleCheck, LuArrowLeft } from "react-icons/lu";



export const AboutPage = () =>
<div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 sm:py-12">
    <div className="w-[calc(100%_-_1.5rem)] sm:w-[92%] max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-4 sm:p-8 shadow-xs space-y-5 sm:space-y-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 text-xs font-bold">
        <LuShieldCheck />
        <span>منصة مهارتي للصيانة والخدمات المنزلية</span>
      </div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        نربطك بأمهر الفنيين المعتمدين بكل شفافية وأمان
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        توفر منصة مهارتي تجربة متكاملة لطلب خدمات الصيانة المنزلية، مقارنة
        عروض الأسعار التنافسية، وحجز المواعيد المناسبة مع تغطية الضمان الذهبي
        لمدة 30 يوماً على جودة التنفيذ.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {[
      "فنيون تم التحقق من هويتهم وخبرتهم",
      "عروض أسعار واضحة بدون رسوم خفية",
      "ضمان ذهبي 30 يوماً على الصيانة"].
      map((item, i) =>
      <div
        key={i}
        className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex items-start gap-2.5 text-xs font-bold text-slate-800 dark:text-slate-200"
      >
            <LuCircleCheck className="text-emerald-600 dark:text-emerald-400 text-base shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
      )}
      </div>
    </div>
  </div>;


export const JoinCraftsmanPage = () =>
<div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 sm:py-12">
    <div className="w-[calc(100%_-_1.5rem)] sm:w-[92%] max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-4 sm:p-8 shadow-xs text-center space-y-5">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
        انضم كمهني معتمد وزد دخلك مع مهارتي
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
        استقبل طلبات الصيانة القريبة من منطقتك، قدّم عروض أسعارك بحرية، وابنِ
        ملف أعمال وتقييمات موثقة تجذب المزيد من العملاء.
      </p>
      <div className="pt-2">
        <Link
        to="/signup?role=worker"
        className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-extrabold transition"
      >
          <span>أنشئ حساب مهني الآن</span>
          <LuArrowLeft />
        </Link>
      </div>
    </div>
  </div>;


export const FaqTermsPage = ({ mode = "faq" }) =>
<div dir="rtl" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 py-8 sm:py-12">
    <div className="w-[calc(100%_-_1.5rem)] sm:w-[92%] max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-4 sm:p-8 shadow-xs space-y-5 sm:space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
        {mode === "terms" ?
      "الشروط والأحكام وسياسة الضمان" :
      "الأسئلة الشائعة"}
      </h1>
      <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
          <h2 className="font-extrabold text-slate-900 dark:text-slate-100 mb-1">
            كيف يعمل الضمان الذهبي لمدة 30 يوماً؟
          </h2>
          <p className="text-xs">
            في حال تكرار نفس العطل خلال 30 يوماً من إتمام الخدمة عبر المنصة،
            تلتزم مهارتي بإعادة فحص المشكلة وإصلاحها دون تكلفة إضافية.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
          <h2 className="font-extrabold text-slate-900 dark:text-slate-100 mb-1">
            متى يتم دفع قيمة الخدمة؟
          </h2>
          <p className="text-xs">
            تختار وسيلة الدفع المناسبة لك أثناء تأكيد الحجز، ولا يتم اعتماد
            اكتمال الطلب إلا بعد معاينتك للعمل وتأكيد الرضا.
          </p>
        </div>
      </div>
    </div>
  </div>;


export const NotFoundPage = () =>
<div
  dir="rtl"
  className="min-h-[70vh] bg-[#F8FAFC] dark:bg-slate-950 flex flex-col items-center justify-center gap-4 p-6 text-center"
>
    <p className="text-4xl font-extrabold text-[#025988] dark:text-sky-400" aria-hidden="true">404</p>
    <h1 className="text-sm text-slate-600 dark:text-slate-300">عذراً، الصفحة المطلوبة غير موجودة.</h1>
    <Link
    to="/"
    className="px-6 py-2.5 rounded-xl bg-[#025988] dark:bg-[#0077a8] text-white text-xs font-bold"
  >
      العودة للرئيسية
    </Link>
  </div>;