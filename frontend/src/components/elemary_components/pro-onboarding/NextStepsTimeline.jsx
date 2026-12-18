/*
 * المكون (Component): NextStepsTimeline
 * الوصف (Purpose): يعرض مراحل الخطوات التالية وحالة اكتمال كل خطوة.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): props: NextStepsTimeline(active).
 */
const ITEMS = [
{ title: "مراجعة البيانات والوثائق", text: "فريق مهارتي بيراجع ملفك خلال 24–48 ساعة" },
{ title: "قرار الاعتماد", text: "لو في حاجة ناقصة، هتلاقي الملاحظات هنا وتقدر تعدّل وتبعت تاني" },
{ title: "ابدأ استقبال الطلبات", text: "ملفك بيظهر للعملاء وتقدر تقدّم عروض أسعار" }];



export default function NextStepsTimeline({ active = 0 }) {
  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-5">
      <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-4">ماذا يحدث بعد إرسال الطلب؟</h2>
      <ol className="space-y-4">
        {ITEMS.map((it, i) =>
        <li key={it.title} className="flex gap-3">
            <span className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${i + 1 === active ? "bg-[#C2410C] text-white" : "bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400"}`}>
              {i + 1}
            </span>
            <div>
              <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                {it.title}
                {i + 1 === active && <span className="text-[#F97316]"> — جارية الآن</span>}
              </h3>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">{it.text}</p>
            </div>
          </li>
        )}
      </ol>
    </section>);

}