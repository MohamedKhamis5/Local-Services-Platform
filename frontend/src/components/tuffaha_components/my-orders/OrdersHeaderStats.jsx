/*
 * المكون (Component): OrdersHeaderStats
 * الوصف (Purpose): يعرض شريط عنوان أو أدوات تحكم فوق محتوى الصفحة.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /orders
 * نقاط مهمة للشرح (Key Notes): props: OrdersHeaderStats(stats,totalOrders,onToggleFilters)؛ تفاعلات: onClick.
 */
import { Link } from "react-router-dom";
import {
  LuFlame,
  LuNavigation,
  LuCalendar,
  LuShieldCheck,
  LuSlidersHorizontal,
  LuPlus,
  LuChevronLeft } from
"react-icons/lu";

const OrdersHeaderStats = ({ stats, totalOrders, onToggleFilters }) => {
  const cards = [
  {
    title: "عروض تنتظر الرد",
    value: `${stats.pendingOffersCount} عروض`,
    valueColor: "text-orange-700 dark:text-[#ff6b00]",
    icon: <LuFlame className="text-xl" />,
    iconBg: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-[#ff6b00]"
  },
  {
    title: "فني في الطريق",
    value: `${stats.inProgressCount} مباشر`,
    valueColor: "text-[#025988] dark:text-sky-400",
    icon: <LuNavigation className="text-xl" />,
    iconBg: "bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400"
  },
  {
    title: "موعد مجدول قادم",
    value: stats.nextScheduledLabel,
    valueColor: "text-amber-700 dark:text-amber-400",
    icon: <LuCalendar className="text-xl" />,
    iconBg: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400"
  },
  {
    title: "الضمانات السارية",
    value: `${stats.activeWarrantiesCount} خدمات`,
    valueColor: "text-slate-900 dark:text-slate-100",
    icon: <LuShieldCheck className="text-xl" />,
    iconBg: "bg-sky-50 dark:bg-sky-500/10 text-[#0369a1] dark:text-sky-400"
  }];


  return (
    <div dir="rtl" className="mb-6">
      
      <nav aria-label="مسار التنقل" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-3">
        <Link to="/" className="hover:text-[#0284c7] dark:hover:text-sky-300 transition-colors">
          الرئيسية
        </Link>
        <LuChevronLeft className="text-xs" />
        <span className="font-bold text-[#0369a1] dark:text-sky-400">
          طلبات الصيانة الخاصة بي
        </span>
      </nav>

      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="text-right">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              طلبات الصيانة الخاصة بي
            </h1>
            <span className="px-3 py-1 rounded-full bg-sky-100/80 dark:bg-sky-500/15 text-[#025988] dark:text-sky-400 text-xs font-extrabold">
              {totalOrders} طلبات
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            تابع حالة عروض الأسعار، وتواصل مع الفنيين المعتمدين وجدول زياراتك
            بكل سهولة.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            <LuSlidersHorizontal className="text-base text-slate-500 dark:text-slate-400" />
            <span>تخصيص العرض</span>
          </button>

          <Link
            to="/create-request"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs sm:text-sm font-extrabold shadow-md shadow-orange-500/20 transition"
          >
            <LuPlus className="text-lg" />
            <span>طلب صيانة جديد</span>
          </Link>
        </div>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) =>
        <div
          key={idx}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-2xs flex items-center justify-between gap-4"
        >
            <div className="text-right">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                {card.title}
              </p>
              <p className={`text-xl sm:text-2xl font-extrabold ${card.valueColor}`}>
                {card.value}
              </p>
            </div>

            <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${card.iconBg}`}
          >
              {card.icon}
            </div>
          </div>
        )}
      </div>
    </div>);

};

export default OrdersHeaderStats;