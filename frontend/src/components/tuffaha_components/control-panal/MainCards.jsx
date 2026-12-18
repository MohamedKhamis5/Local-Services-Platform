/*
 * المكون (Component): MainCards
 * الوصف (Purpose): يعرض بطاقة معلومات منظمة وتفاعلات مرتبطة ببياناتها.
 * المسؤول (Owner): حسن تفاحة
 * الصفحة (Page): /dashboard
 * نقاط مهمة للشرح (Key Notes): props: MainCards(stats,loading)؛ مكونات: Cards.
 */
import {
  LuClipboardList,
  LuCircleCheck,
  LuTag,
  LuWallet,
  LuClock,
  LuShieldCheck,
  LuEye,
  LuLock } from
"react-icons/lu";
import { FaStar } from "react-icons/fa";
import Cards from "./Cards";
import { formatDate, formatMoney } from "../../../config/locale";


const appointmentText = (next) => {
  if (!next) return "لا توجد زيارات مجدولة حاليًا";
  const d = new Date(next.date);
  const isToday = d.toDateString() === new Date().toDateString();
  const day = isToday ? "اليوم" : formatDate(next.date, { weekday: "long", day: "numeric", month: "long" });
  return `زيارة مجدولة ${day} — ${next.time}`;
};

const MainCards = ({ stats, loading }) => {
  const activeCount = stats?.activeCount ?? 0;
  const completedCount = stats?.completedCount ?? 0;
  const pendingOffersCount = stats?.pendingOffersCount ?? 0;
  const lowestOfferPrice = stats?.lowestOfferPrice ?? 0;
  const totalSpent = stats?.totalSpent ?? 0;

  const cardsData = [
  {
    icon: <LuClipboardList />,
    iconBg: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
    badge: activeCount > 0 ? "تنبيه نشط" : "لا يوجد",
    badgeStyle: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
    badgeDotColor: "bg-amber-500",
    value: String(activeCount),
    title: "الطلبات المفتوحة والنشطة",
    footerIcon: <LuClock className="text-sky-600 dark:text-sky-400 text-sm" />,
    footerText: appointmentText(stats?.nextAppointment)
  },
  {
    icon: <LuCircleCheck />,
    iconBg: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    badge:
    <>
          <span>{stats?.avgRating ?? "5.0"}</span>
          <FaStar className="text-amber-400 text-xs" />
        </>,

    badgeStyle: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
    value: String(completedCount),
    unit: `${stats?.successRate ?? 100}% نجاح`,
    unitStyle: "text-xs font-bold text-emerald-700 dark:text-emerald-400",
    title: "الأعمال والطلبات المكتملة",
    footerIcon: <LuShieldCheck className="text-emerald-600 dark:text-emerald-400 text-sm" />,
    footerText: "مغطاة بالضمان الذهبي 30 يوماً"
  },
  {
    icon: <LuTag />,
    iconBg: "bg-sky-50 dark:bg-sky-500/10 text-sky-500 dark:text-sky-400",
    badge: pendingOffersCount > 0 ? "جديدة الآن" : "محدث",
    badgeStyle: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400",
    badgeDotColor: "bg-sky-500",
    value: String(pendingOffersCount),
    title: "عروض الأسعار المعلقة",
    footerIcon: <LuEye className="text-sky-500 dark:text-sky-400 text-sm" />,
    footerText:
    lowestOfferPrice > 0 ?
    `أقل عرض يبدأ من ${formatMoney(lowestOfferPrice)}` :
    "لا توجد عروض معلقة حالياً"
  },
  {
    icon: <LuWallet />,
    iconBg: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400",
    badge: "محفظة مهارتي",
    badgeStyle: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400",
    value: totalSpent.toLocaleString("ar-EG"),
    unit: "ج.م",
    unitStyle: "text-sm font-medium text-slate-600 dark:text-slate-400",
    title: "إجمالي المصروفات على الصيانة",
    footerIcon: <LuLock className="text-emerald-600 dark:text-emerald-400 text-sm" />,
    footerText: "دفع آمن — المبلغ محجوز لحد تأكيد الاستلام"
  }];


  return (
    <div
      dir="rtl"
      className="w-[calc(100%_-_1.5rem)] sm:w-[92%] min-w-0 mx-auto mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
    >
      {loading ?
      cardsData.map((_, i) => <div key={i} className="h-44 rounded-3xl bg-slate-200/60 dark:bg-slate-700/60 animate-pulse" aria-hidden="true" />) :
      cardsData.map((item, index) => <Cards key={index} {...item} />)}
    </div>);

};

export default MainCards;