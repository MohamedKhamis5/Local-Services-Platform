/*
 * المكون (Component): GoldenGuarantee
 * الوصف (Purpose): يعرض ملخص ضمان المنصة ومعلومات الحماية للعميل.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { Link } from "react-router-dom";
import { LuShieldCheck } from "react-icons/lu";

const GoldenGuarantee = () => {
  return (
    <div
      dir="rtl"
      className="rounded-3xl bg-gradient-to-br from-[#FFF9F2] dark:from-amber-500/15 to-[#FFF2E2] dark:to-orange-500/10 border border-amber-200/70 dark:border-amber-500/25 p-6 shadow-sm"
    >
      <div className="flex items-start gap-3.5 text-right">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
          <LuShieldCheck className="text-2xl" />
        </div>

        <div>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            الضمان الذهبي لمهارتي
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5">
            كل خدمة صيانة محجوزة عبر مهارتي مؤمنة بنسبة 100%. نضمن إعادة الخدمة
            مجاناً أو استرداد أموالك خلال 30 يوماً من انتهاء العمل.
          </p>
        </div>
      </div>

      <div className="border-t border-amber-200/70 dark:border-amber-500/25 my-4" />

      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-slate-600 dark:text-slate-400">
          تأمين ضد الأضرار حتى 50,000 ج.م
        </span>
        <Link
          to="/terms"
          className="font-bold text-amber-700 dark:text-amber-400 hover:underline shrink-0"
        >
          الشروط والأحكام
        </Link>
      </div>
    </div>);

};

export default GoldenGuarantee;