/*
 * المكون (Component): JoinProBanner
 * الوصف (Purpose): يدعو المهنيين للانضمام إلى المنصة عبر بانر الصفحة الرئيسية.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): props: JoinProBanner(user).
 */
import { Link } from "react-router-dom";
import { LuArrowLeft, LuWallet, LuCalendarCheck, LuStar } from "react-icons/lu";

const PERKS = [
{ icon: LuWallet, text: "أرباحك بتتحول بعد تأكيد العميل مباشرة" },
{ icon: LuCalendarCheck, text: "اختار الطلبات والمواعيد اللي تناسبك" },
{ icon: LuStar, text: "ابنِ ملف وتقييمات موثقة تجيبلك عملاء أكتر" }];



const JoinProBanner = ({ user }) => {
  if (user?.role && user.role !== "customer") return null;
  return (
    <section className="w-full px-4 pb-16 lg:pb-24 bg-[#F7F9FC] dark:bg-slate-950">
      <div className="max-w-6xl mx-auto rounded-[2rem] bg-linear-to-l from-[#EA580C] to-[#C2410C] p-5 sm:p-8 lg:p-12 text-white grid lg:grid-cols-[1.4fr_1fr] gap-6 sm:gap-8 items-center">
        <div className="space-y-4">
          <p className="text-sm font-bold text-orange-50">انضم لشبكة مهارتي</p>
          <h2 className="text-2xl lg:text-4xl font-extrabold leading-tight">عندك حرفة؟ زوّد دخلك واستقبل طلبات قريبة منك</h2>
          <ul className="space-y-2">
            {PERKS.map(({ icon: Icon, text }) =>
            <li key={text} className="flex items-center gap-2 text-sm font-semibold">
                <Icon className="shrink-0" /> {text}
              </li>
            )}
          </ul>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
          <Link
            to="/signup?role=worker"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white text-[#c2410c] font-extrabold text-sm hover:bg-orange-50 transition"
          >
            سجّل كمهني مجانًا الآن <LuArrowLeft />
          </Link>
          <Link
            to="/join"
            className="inline-flex items-center justify-center px-6 py-4 rounded-2xl border-2 border-white/60 text-white font-bold text-sm hover:bg-white/10 transition"
          >
            تعرف على مزايا الشراكة
          </Link>
        </div>
      </div>
    </section>);

};

export default JoinProBanner;