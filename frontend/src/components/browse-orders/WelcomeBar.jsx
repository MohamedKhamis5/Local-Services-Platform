import { Link } from "react-router-dom";
import { LuMapPin, LuClock3 } from "react-icons/lu";

// الكارت اللي فوق: الترحيب + زرار استقبال الطلبات + الإحصائيات
// كل القيم من /api/pro/dashboard (كانت ثابتة: الرياض، 96%، 7 دقائق)
const ONBOARDING_TEXT = {
  submitted: { badge: "ملفك قيد المراجعة من الإدارة", link: "تابع حالة طلب الاعتماد" },
  rejected: { badge: "ملفك محتاج تعديل", link: "راجع الملاحظات وعدّل ملفك" },
  draft: { badge: "ملفك المهني غير مكتمل", link: "كمّل ملفك المهني وارفع الوثائق" },
};

const WelcomeBar = ({ onboardingStatus, name, count, city, status, acceptance, online, onToggle, toggling }) => {
  const approved = status === "active" || status === "warning";
  const onboarding = ONBOARDING_TEXT[onboardingStatus] || ONBOARDING_TEXT.draft;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <div className="flex flex-wrap gap-2 mb-3 text-xs">
          {approved ? (
            <span className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              حساب فني معتمد
            </span>
          ) : (
            <span className="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 px-3 py-1 rounded-full">
              <LuClock3 />
              {onboarding.badge}
            </span>
          )}
          {city && (
            <span className="flex items-center gap-1 bg-sky-50 dark:bg-sky-500/10 text-[#006591] dark:text-sky-400 px-3 py-1 rounded-full">
              <LuMapPin />
              منطقة {city}
            </span>
          )}
        </div>

        <h1 className="text-2xl lg:text-3xl font-extrabold text-[#111C2D] dark:text-slate-100 mb-2">
          مرحبًا يا م. {name} 👋
        </h1>

        <p className="text-slate-600 dark:text-slate-300">
          يتوفر حاليًا{" "}
          <span className="font-bold text-[#006591] dark:text-sky-400">{count} طلبًا جديدًا</span>{" "}
          بانتظار عروض أسعار تنافسية.
        </p>
        {!approved && (
          <p className="text-xs text-amber-700 dark:text-amber-400 mt-2">
            تقدر تتصفح الطلبات، وتقديم العروض يتفعّل بعد اعتماد حسابك.{" "}
            <Link to="/pro/onboarding" className="font-bold underline">
              {onboarding.link}
            </Link>
          </p>
        )}
      </div>

      <div className="flex items-center gap-6 bg-[#F0F3FF] dark:bg-slate-800 rounded-2xl p-4">
        <button
          type="button"
          onClick={onToggle}
          disabled={toggling}
          className="flex items-center gap-3 bg-white dark:bg-slate-900 rounded-xl px-4 py-3 cursor-pointer disabled:opacity-60"
        >
          <span
            className={
              "w-2.5 h-2.5 rounded-full " +
              (online ? "bg-emerald-500" : "bg-slate-400 dark:bg-slate-500")
            }
          ></span>
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            استقبال الطلبات الفورية
          </span>
          <span
            className={
              "w-11 h-6 rounded-full p-0.5 flex transition-colors " +
              (online ? "bg-emerald-500 justify-end" : "bg-slate-300 dark:bg-slate-600 justify-start")
            }
          >
            <span className="w-5 h-5 rounded-full bg-white dark:bg-slate-900 shadow"></span>
          </span>
        </button>

        <div className="text-center">
          <div className="text-xs text-slate-600 dark:text-slate-400">العروض المقبولة</div>
          <div className="text-xl font-bold text-[#006591] dark:text-sky-400">
            {acceptance == null ? "—" : `${acceptance}%`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBar;
