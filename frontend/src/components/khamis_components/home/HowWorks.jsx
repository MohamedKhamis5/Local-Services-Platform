/*
 * المكون (Component): HowWorks
 * الوصف (Purpose): يشرح خطوات استخدام المنصة من خلال أقسامها الإرشادية.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import steps from "../../../data/Steps";

function HowWorks() {
  return (
    <section className="bg-[#F0F3FF] dark:bg-slate-900/50 w-full px-3 sm:px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-white dark:bg-slate-900 px-4 py-1 text-sm font-medium text-blue-600 dark:text-blue-400 shadow-sm">
            خطوات واضحة وبسيطة
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100 md:text-4xl">
            كيف تعمل منصة مهارتي؟
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            احصل على أفضل خدمة صيانة لمنزلك في ثلاث خطوات مدروسة ومضمونة
            بالكامل.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className="relative rounded-2xl bg-white dark:bg-slate-900 p-5 sm:p-8 text-center shadow-sm"
              >
                <span
                  className={`absolute -top-3 right-1/2 flex h-7 w-7 translate-x-10 items-center justify-center rounded-full text-sm font-bold text-white ${step.badgeColor}`}
                >
                  {step.id}
                </span>

                <div
                  className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full ${step.iconBg} ${step.iconColor}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {step.title}
                </h3>

                <p className="leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
              </div>);

          })}
        </div>
      </div>
    </section>);

}
export default HowWorks;