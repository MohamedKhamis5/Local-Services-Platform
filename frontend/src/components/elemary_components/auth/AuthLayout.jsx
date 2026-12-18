/*
 * المكون (Component): AuthLayout, SocialLogin
 * الوصف (Purpose): ينظم تخطيط صفحات الدخول والتسجيل وأزرار التبويب والدخول الاجتماعي مع سمة الواجهة.
 * المسؤول (Owner): العمري
 * الصفحة (Page): /login, /signup
 * نقاط مهمة للشرح (Key Notes): props: AuthLayout(active,children,width)؛ hooks: useTheme؛ مكونات: ComingSoonButton؛ تفاعلات: onClick.
 */
import { Link } from "react-router-dom";
import { LuWrench, LuLogIn, LuUserPlus, LuArrowRight, LuLock, LuSun, LuMoon } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import ComingSoonButton from "../../common/ComingSoonButton";
import { useTheme } from "../../../lib/useTheme";


export default function AuthLayout({ active, children, width = "max-w-xl" }) {
  const { dark, toggle } = useTheme();

  const tab = (key, to, Icon, label) =>
  <Link
    to={to}
    aria-current={active === key ? "page" : undefined}
    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm transition-colors ${
    active === key ?
    "bg-white dark:bg-slate-700 text-[#006591] dark:text-sky-400 font-bold shadow-sm" :
    "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 font-medium"}`
    }
  >
      <Icon /> {label}
    </Link>;


  return (
    <div dir="rtl" className="relative min-h-screen bg-linear-to-b from-[#eef4fb] dark:from-slate-950 via-[#f3f7fa] dark:via-slate-900 to-[#fff4ec] dark:to-slate-950 py-6 sm:py-12 px-3 sm:px-4 text-slate-800 dark:text-slate-200">
      
      <button
        type="button"
        aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
        onClick={toggle}
        className="absolute top-4 left-4 p-2 rounded-xl bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer transition-colors"
      >
        {dark ? <LuSun size={18} /> : <LuMoon size={18} />}
      </button>

      <div className={`${width} mx-auto`}>
        <header className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-3 mb-2">
            <span className="w-11 h-11 rounded-xl bg-[#006591] dark:bg-[#0077a8] text-white flex items-center justify-center shadow-sm text-xl">
              <LuWrench />
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">مهارتي</span>
          </Link>
          <p className="text-sm text-slate-600 dark:text-slate-400">بوابتك الموثوقة لأفضل الكفاءات والخدمات المهنية في مصر</p>
        </header>

        <main className="min-w-0 bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 border border-slate-100 dark:border-slate-800 p-4 sm:p-8">
          <h1 className="sr-only">{active === "login" ? "تسجيل الدخول إلى مهارتي" : "إنشاء حساب جديد في مهارتي"}</h1>
          <nav className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl grid grid-cols-2 gap-1 mb-7" aria-label="نوع العملية">
            {tab("login", "/login", LuLogIn, "تسجيل الدخول")}
            {tab("signup", "/signup", LuUserPlus, "حساب جديد")}
          </nav>
          {children}
        </main>

        <footer className="mt-6 flex flex-col items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
          <p className="flex items-center gap-1.5">
            <LuLock /> بياناتك مشفرة وآمنة ولا تتم مشاركتها مع أي طرف
          </p>
          <Link to="/" className="inline-flex items-center gap-1 font-bold text-[#006591] dark:text-sky-400 hover:underline">
            <LuArrowRight /> العودة للرئيسية
          </Link>
        </footer>
      </div>
    </div>);

}


export function SocialLogin() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
        أو المتابعة السريعة عبر
        <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
      </div>
      <ComingSoonButton
        wrapperClass="w-full"
        message="الدخول بـ Google قريبًا"
        className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 cursor-pointer transition"
      >
        <FcGoogle className="text-lg" /> المتابعة عبر Google
      </ComingSoonButton>
    </div>);

}