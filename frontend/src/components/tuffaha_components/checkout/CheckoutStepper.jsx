/*
 * المكون (Component): CheckoutStepper
 * الوصف (Purpose): يعرض مرحلة من خطوات الواجهة ويربط حالة اكتمالها بالتقدم.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /checkout/:orderId/:offerId
 * نقاط مهمة للشرح (Key Notes): props: CheckoutStepper(currentStep).
 */
import { LuCheck } from "react-icons/lu";

const CheckoutStepper = ({ currentStep = 2 }) => {
  const steps = [
  { num: 1, label: "الخطوة 1", title: "اختيار العرض الفني" },
  { num: 2, label: "الخطوة الحالية", title: "تأكيد الموعد والعنوان" },
  { num: 3, label: "الخطوة 3", title: "اكتمال الحجز والدفع" }];


  return (
    <div
      dir="rtl"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 px-6 py-4 shadow-2xs mb-6"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
        {steps.map((step, idx) => {
          const isDone = step.num < currentStep;
          const isActive = step.num === currentStep;

          return (
            <div key={step.num} className="flex items-center gap-3 flex-1 w-full">
              <div className="flex items-center gap-2.5 shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition ${
                  isDone ?
                  "bg-emerald-500 text-white" :
                  isActive ?
                  "bg-[#0369a1] text-white ring-4 ring-sky-100 dark:ring-sky-500/25" :
                  "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`
                  }
                >
                  {isDone ? <LuCheck className="text-sm" /> : step.num}
                </div>

                <div className="text-right">
                  <div
                    className={`text-[10px] font-bold ${
                    isActive ? "text-[#0369a1] dark:text-sky-400" : "text-slate-600 dark:text-slate-400"}`
                    }
                  >
                    {step.label}
                  </div>
                  <div
                    className={`text-xs font-extrabold ${
                    isDone || isActive ? "text-slate-900 dark:text-slate-100" : "text-slate-600 dark:text-slate-400"}`
                    }
                  >
                    {step.title}
                  </div>
                </div>
              </div>

              {idx < steps.length - 1 &&
              <div
                className={`hidden sm:block h-0.5 flex-1 mx-2 rounded-full ${
                isDone ? "bg-emerald-400" : "bg-slate-200 dark:bg-slate-700"}`
                }
              />
              }
            </div>);

        })}
      </div>
    </div>);

};

export default CheckoutStepper;