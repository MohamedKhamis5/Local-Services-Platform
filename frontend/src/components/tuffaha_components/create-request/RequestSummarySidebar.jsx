/*
 * المكون (Component): RequestSummarySidebar
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /create-request
 * نقاط مهمة للشرح (Key Notes): props: RequestSummarySidebar(budgetText,dateText,slotText,category,addressText,urgent)؛ مكونات: ComingSoonButton.
 */
import ComingSoonButton from "../../common/ComingSoonButton";
import {
  LuClipboardList,
  LuEye,
  LuLightbulb,
  LuShieldCheck,
  LuHeadset } from
"react-icons/lu";
import { categoryLabel } from "../../../config/categories";


const RequestSummarySidebar = ({ budgetText, dateText, slotText, category, addressText, urgent }) => {
  return (
    <aside dir="rtl" className="space-y-6 lg:sticky lg:top-20">
      
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <LuClipboardList className="text-[#0284c7] dark:text-sky-400 text-lg" />
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              ملخص الطلب
            </h2>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400 text-[11px] font-bold">
            مراجعة حية
          </span>
        </div>

        <div className="space-y-3 text-xs border-t border-slate-100 dark:border-slate-800 pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-600 dark:text-slate-400">التصنيف:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">
              {categoryLabel(category)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-600 dark:text-slate-400">الميزانية:</span>
            <span className="font-extrabold text-[#025988] dark:text-sky-400">
              {budgetText}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-600 dark:text-slate-400">الموعد:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 text-left">
              {[dateText, slotText].filter(Boolean).join(" • ") || "غير محدد"}
              {urgent && <span className="block text-[10px] text-orange-700 dark:text-orange-400 font-extrabold">أولوية عاجلة</span>}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-600 dark:text-slate-400">المنطقة:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-44">
              {addressText || "اختر العنوان"}
            </span>
          </div>
        </div>

        <div className="mt-5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 flex items-center gap-3 text-right">
          <div className="w-9 h-9 rounded-xl bg-sky-100/80 dark:bg-sky-500/15 text-[#0284c7] dark:text-sky-400 flex items-center justify-center shrink-0">
            <LuEye className="text-base" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
              طلبك بيظهر فورًا للمهنيين المعتمدين
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              والعروض بتوصلك على صفحة الطلب أول بأول
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm text-right">
        <div className="flex items-center gap-2 mb-4">
          <LuLightbulb className="text-amber-500 text-lg shrink-0" />
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            كيف تضمن أفضل عرض سعر؟
          </h2>
        </div>

        <ol className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <p>
              <strong className="text-slate-800 dark:text-slate-200">صف المشكلة بدقة:</strong> اذكر
              العلامة التجارية ونوع العطل لتجنب زيارة الاستكشاف الإضافية.
            </p>
          </li>

          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <p>
              <strong className="text-slate-800 dark:text-slate-200">صورة واضحة تكفي:</strong> تصوير
              العطل مع توضيح محيطه يساعد الفني على إحضار القطع المطلوبة.
            </p>
          </li>

          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <p>
              <strong className="text-slate-800 dark:text-slate-200">المرونة في الوقت:</strong> اختيار
              وقت متاح خلال الأسبوع قد يوفر من رسوم الحضور المستعجلة.
            </p>
          </li>
        </ol>
      </div>

      
      <div className="rounded-3xl bg-gradient-to-br from-[#FFF9F2] dark:from-amber-500/15 to-[#FFF2E2] dark:to-orange-500/10 border border-amber-200/70 dark:border-amber-500/25 p-6 shadow-sm text-right">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-lg" />
          </div>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            ضمان مهارتي الذهبي
          </h2>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          مبلغ الخدمة محمي بالكامل لدى مهارتي، ولا يتم تحويل المستحقات للفني إلا
          بعد انتهاء العمل ورضاك التام بنسبة 100%.
        </p>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-amber-800 dark:text-amber-300 pb-4 border-b border-amber-200/70 dark:border-amber-500/25">
          <span className="px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-900/70">
            ✓ فنيون بهوية موثقة
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/70 dark:bg-slate-900/70">
            ✓ ضمان 30 يوماً
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <LuHeadset className="text-sky-600 dark:text-sky-400" />
            <span>تحتاج مساعدة في صياغة الطلب؟</span>
          </span>
          <ComingSoonButton message="المحادثة قريبًا" className="font-bold text-[#0369a1] dark:text-sky-400 hover:underline cursor-pointer">
            محادثة فورية
          </ComingSoonButton>
        </div>
      </div>
    </aside>);

};

export default RequestSummarySidebar;