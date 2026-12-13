import { Link } from "react-router-dom";
import {
  LuClipboardList,
  LuEye,
  LuLightbulb,
  LuShieldCheck,
  LuHeadset,
} from "react-icons/lu";
import { serviceCategoriesList } from "./Step1TitleCategory";

const RequestSummarySidebar = ({ budget, date, timeSlot, category, location }) => {
  const categoryObj = serviceCategoriesList.find((c) => c.key === category);

  const formattedBudget = !budget
    ? "غير محدد"
    : isNaN(Number(budget))
    ? budget
    : `${budget} ج.م`;

  return (
    <aside dir="rtl" className="space-y-6 lg:sticky lg:top-20">
      {/* 1. كارت ملخص الطلب الحي */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <LuClipboardList className="text-[#0284c7] text-lg" />
            <h2 className="text-base font-extrabold text-slate-900">
              ملخص الطلب
            </h2>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0284c7] text-[11px] font-bold">
            مراجعة حية
          </span>
        </div>

        <div className="space-y-3 text-xs border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">التصنيف:</span>
            <span className="font-bold text-slate-800">
              {categoryObj?.title || "سباكة وصحية"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">الميزانية:</span>
            <span className="font-extrabold text-[#025988]">
              {formattedBudget}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">الموعد:</span>
            <span className="font-bold text-slate-800 text-left">
              {date ? `${date} • ` : ""}
              {timeSlot.split("(")[0].trim()}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">المنطقة:</span>
            <span className="font-bold text-slate-800 truncate max-w-44">
              {location || "غير محدد"}
            </span>
          </div>
        </div>

        <div className="mt-5 p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3 text-right">
          <div className="w-9 h-9 rounded-xl bg-sky-100/80 text-[#0284c7] flex items-center justify-center shrink-0">
            <LuEye className="text-base" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-800">
              متوقع وصول 4-7 عروض
            </div>
            <div className="text-[11px] text-slate-400">
              خلال أقل من 15 دقيقة
            </div>
          </div>
        </div>
      </div>

      {/* 2. كيف تضمن أفضل عرض سعر؟ */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm text-right">
        <div className="flex items-center gap-2 mb-4">
          <LuLightbulb className="text-amber-500 text-lg shrink-0" />
          <h2 className="text-base font-extrabold text-slate-900">
            كيف تضمن أفضل عرض سعر؟
          </h2>
        </div>

        <ol className="space-y-3.5 text-xs text-slate-600 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-50 text-amber-700 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <p>
              <strong className="text-slate-800">صف المشكلة بدقة:</strong> اذكر
              العلامة التجارية ونوع العطل لتجنب زيارة الاستكشاف الإضافية.
            </p>
          </li>

          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-50 text-amber-700 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <p>
              <strong className="text-slate-800">صورة واضحة تكفي:</strong> تصوير
              العطل مع توضيح محيطه يساعد الفني على إحضار القطع المطلوبة.
            </p>
          </li>

          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-amber-50 text-amber-700 font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <p>
              <strong className="text-slate-800">المرونة في الوقت:</strong> اختيار
              وقت متاح خلال الأسبوع قد يوفر من رسوم الحضور المستعجلة.
            </p>
          </li>
        </ol>
      </div>

      {/* 3. ضمان مهارتي الذهبي */}
      <div className="rounded-3xl bg-gradient-to-br from-[#FFF9F2] to-[#FFF2E2] border border-amber-200/70 p-6 shadow-sm text-right">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
            <LuShieldCheck className="text-lg" />
          </div>
          <h2 className="text-base font-extrabold text-slate-900">
            ضمان مهارتي الذهبي
          </h2>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          مبلغ الخدمة محمي بالكامل لدى مهارتي، ولا يتم تحويل المستحقات للفني إلا
          بعد انتهاء العمل ورضاك التام بنسبة 100%.
        </p>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-amber-800 pb-4 border-b border-amber-200/70">
          <span className="px-2.5 py-1 rounded-lg bg-white/70">
            ✓ فنيون بهوية موثقة
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/70">
            ✓ ضمان 30 يوماً
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <LuHeadset className="text-sky-600" />
            <span>تحتاج مساعدة في صياغة الطلب؟</span>
          </span>
          <Link
            to="/dashboard"
            className="font-bold text-[#0284c7] hover:underline"
          >
            محادثة فورية
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default RequestSummarySidebar;