import {
  LuClipboardList,
  LuCircleCheck,
  LuTag,
  LuWallet,
  LuClock,
  LuShieldCheck,
  LuEye,
  LuLock,
} from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import Cards from "./Cards";

const MainCards = ({ stats }) => {
  const activeCount = stats?.activeCount ?? 0;
  const completedCount = stats?.completedCount ?? 0;
  const pendingOffersCount = stats?.pendingOffersCount ?? 0;
  const lowestOfferPrice = stats?.lowestOfferPrice ?? 0;
  const totalSpent = stats?.totalSpent ?? 0;

  const cardsData = [
    {
      icon: <LuClipboardList />,
      iconBg: "bg-amber-50 text-amber-600",
      badge: activeCount > 0 ? "تنبيه نشط" : "لا يوجد",
      badgeStyle: "bg-amber-50 text-amber-700",
      badgeDotColor: "bg-amber-500",
      value: String(activeCount),
      title: "الطلبات المفتوحة والنشطة",
      footerIcon: <LuClock className="text-sky-600 text-sm" />,
      footerText: stats?.nextAppointmentText || "لا توجد زيارات مجدولة حالياً",
    },
    {
      icon: <LuCircleCheck />,
      iconBg: "bg-emerald-50 text-emerald-600",
      badge: (
        <>
          <span>{stats?.avgRating ?? "5.0"}</span>
          <FaStar className="text-amber-400 text-xs" />
        </>
      ),
      badgeStyle: "bg-amber-50 text-amber-700",
      value: String(completedCount),
      unit: `${stats?.successRate ?? 100}% نجاح`,
      unitStyle: "text-xs font-bold text-emerald-600",
      title: "الأعمال والطلبات المكتملة",
      footerIcon: <LuShieldCheck className="text-emerald-600 text-sm" />,
      footerText: "مغطاة بالضمان الذهبي 30 يوماً",
    },
    {
      icon: <LuTag />,
      iconBg: "bg-sky-50 text-sky-500",
      badge: pendingOffersCount > 0 ? "جديدة الآن" : "محدث",
      badgeStyle: "bg-sky-50 text-sky-600",
      badgeDotColor: "bg-sky-500",
      value: String(pendingOffersCount),
      title: "عروض الأسعار المعلقة",
      footerIcon: <LuEye className="text-sky-500 text-sm" />,
      footerText:
        lowestOfferPrice > 0
          ? `أقل عرض يبدأ من ${lowestOfferPrice} ج.م`
          : "لا توجد عروض معلقة حالياً",
    },
    {
      icon: <LuWallet />,
      iconBg: "bg-violet-50 text-violet-600",
      badge: "محفظة مهارتي",
      badgeStyle: "bg-indigo-50 text-indigo-700",
      value: totalSpent.toLocaleString(),
      unit: "ج.م",
      unitStyle: "text-sm font-medium text-slate-500",
      title: "إجمالي المصروفات على الصيانة",
      footerIcon: <LuLock className="text-emerald-600 text-sm" />,
      footerText: "دفع آمن معتمد ومفوتر ضريبياً",
    },
  ];

  return (
    <div
      dir="rtl"
      className="w-[92%] mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
    >
      {cardsData.map((item, index) => (
        <Cards key={index} {...item} />
      ))}
    </div>
  );
};

export default MainCards;