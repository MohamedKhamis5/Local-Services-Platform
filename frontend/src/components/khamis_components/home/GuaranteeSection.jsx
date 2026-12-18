/*
 * المكون (Component): GuaranteeSection
 * الوصف (Purpose): يعرض معلومات الضمان والحماية المرتبطة بخدمات المنصة في الصفحة الرئيسية.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { LuShieldCheck, LuBadgePercent, LuUserCheck, LuHeadphones, LuTimer } from "react-icons/lu";

const FEATURES = [
{ icon: LuBadgePercent, value: "صفر", label: "رسوم على العميل", text: "تدفع سعر العرض فقط بدون أي عمولة إضافية." },
{ icon: LuUserCheck, value: "100%", label: "تحقق أمني", text: "كل مهني بيتراجع حسابه وهويته قبل الاعتماد." },
{ icon: LuHeadphones, value: "24/7", label: "دعم فني", text: "فريق الدعم معاك لو حصلت أي مشكلة في الطلب." },
{ icon: LuTimer, value: "30 يوم", label: "ضمان على العمل", text: "لو العطل رجع خلال 30 يوم نصلحه بدون تكلفة." }];



const GuaranteeSection = () =>
<section className="w-full px-4 py-14 lg:py-20 bg-[#F7F9FC] dark:bg-slate-950">
    <div className="max-w-6xl mx-auto rounded-[2rem] bg-[#0b2540] text-white p-5 sm:p-8 lg:p-12 grid lg:grid-cols-2 gap-6 sm:gap-10 items-center overflow-hidden relative">
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#006591]/40 dark:bg-sky-500/40 blur-3xl" aria-hidden="true" />
      <div className="relative space-y-5">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold text-amber-300">
          <LuShieldCheck /> ضمان مهارتي الذهبي
        </span>
        <h2 className="text-2xl lg:text-4xl font-extrabold leading-tight">
          خدمتك منجزة بما يرضيك، أو نسترجع أموالك كاملة
        </h2>
        <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
          المبلغ بيفضل محجوز عند مهارتي لحد ما تأكد إن الشغل خلص زي ما اتفقت. ولو فيه مشكلة تقدر تبلغ خلال 30 يوم
          وفريقنا يفصل فيها بحياد.
        </p>
      </div>
      <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FEATURES.map(({ icon: Icon, value, label, text }) =>
      <div key={label} className="rounded-2xl bg-white/5 border border-white/10 p-5">
            <Icon className="text-2xl text-sky-300 mb-3" />
            <p className="text-2xl font-extrabold">{value}</p>
            <p className="text-sm font-bold text-slate-200">{label}</p>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">{text}</p>
          </div>
      )}
      </div>
    </div>
  </section>;


export default GuaranteeSection;