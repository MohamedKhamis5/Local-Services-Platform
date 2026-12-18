/*
 * المكون (Component): VerificationBanner
 * الوصف (Purpose): يعرض تنبيهًا بحالة التحقق وتوجيه المستخدم لاستكمال متطلبات الحساب.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /pro/onboarding
 * نقاط مهمة للشرح (Key Notes): لا يستخدم hooks أو API؛ يعرض محتوى ثابتًا..
 */
import { Link } from "react-router-dom";
import { LuShieldCheck, LuAward } from "react-icons/lu";

export default function VerificationBanner() {
  return (
    <section className="grid sm:grid-cols-2 gap-4">
      <div className="rounded-3xl bg-[#F0F3FF] dark:bg-slate-900 p-5 flex gap-3">
        <LuShieldCheck className="text-2xl text-[#006591] dark:text-sky-400 shrink-0" />
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">لماذا نطلب التوثيق الدقيق؟</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            عشان العميل يفتح بابه وهو مطمّن. وثائقك محفوظة في مكان خاص، ومحدش بيشوفها غيرك أنت وفريق المراجعة.{" "}
            <Link to="/terms" className="font-bold text-[#006591] dark:text-sky-400 hover:underline">الشروط والأحكام</Link>
          </p>
        </div>
      </div>
      <div className="rounded-3xl bg-linear-to-br from-[#FFF9F2] dark:from-amber-500/15 to-[#FFF2E2] dark:to-orange-500/10 border border-amber-200/70 dark:border-amber-500/25 p-5 flex gap-3">
        <LuAward className="text-2xl text-amber-500 shrink-0" />
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">الشارة الذهبية</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">ارفع وثيقة العمل الحر أو شهادة اعتماد، وهتاخد الشارة الذهبية مع اعتماد حسابك.</p>
        </div>
      </div>
    </section>);

}