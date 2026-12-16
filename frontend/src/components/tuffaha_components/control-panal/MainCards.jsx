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

import Cards from "./Cards";

const MainCards = ({ values }) => {
  const cardsData = [
    {
      icon: <LuClipboardList />,
      iconBg: "bg-amber-50 text-amber-600",
      badge: "تنبيه نشط",
      badgeStyle: "bg-amber-50 text-amber-700",
      badgeDotColor: "bg-amber-500",
      value: values[0],
      title: "الطلبات المفتوحة والنشطة",
      footerIcon: <LuClock className="text-sky-600 text-sm" />,
      footerText: "مهارتي",
    },
    {
      icon: <LuCircleCheck />,
      iconBg: "bg-emerald-50 text-emerald-600",
      badge: "نشطة",
      badgeStyle: "bg-amber-50 text-amber-700",
      value: values[1],
      unit: "",
      unitStyle: "text-xs font-bold text-emerald-600",
      title: "الحجوزات النشطة",
      footerIcon: <LuShieldCheck className="text-emerald-600 text-sm" />,
      footerText: "مهارتي",
    },

    {
      icon: <LuTag />,
      iconBg: "bg-sky-50 text-sky-500",
      badge: "جديدة الآن",
      badgeStyle: "bg-sky-50 text-sky-600",
      badgeDotColor: "bg-sky-500",
      value: values[2],
      title: "عروض الأسعار المعلقة",
      footerIcon: <LuEye className="text-sky-500 text-sm" />,
      footerText: "مهارتي",
    },
    {
      icon: <LuWallet />,
      iconBg: "bg-violet-50 text-violet-600",
      badge: "محفظة مهارتي",
      badgeStyle: "bg-indigo-50 text-indigo-700",
      value: values[3],
      unit: "ج.م",
      unitStyle: "text-sm font-medium text-slate-500",
      title: "إجمالي المصروفات على الصيانة",
      footerIcon: <LuLock className="text-emerald-600 text-sm" />,
      footerText: "مهارتي",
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
