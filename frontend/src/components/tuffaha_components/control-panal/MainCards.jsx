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




// لسه الداتا مش مبروطه لحين الاكتمال كان معكم حسن تفاحه
// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش




const MainCards = () => {
  const cardsData = [
    {
      icon: <LuClipboardList />,
      iconBg: "bg-amber-50 text-amber-600",
      badge: "تنبيه نشط",
      badgeStyle: "bg-amber-50 text-amber-700",
      badgeDotColor: "bg-amber-500",
      value: "3",
      title: "الطلبات المفتوحة والنشطة",
      footerIcon: <LuClock className="text-sky-600 text-sm" />,
      footerText: "زيارة فحص مجدولة اليوم 4:30 م",
    },
    {
      icon: <LuCircleCheck />,
      iconBg: "bg-emerald-50 text-emerald-600",
      badge: (
        <>
          <span>5.0</span>
          <FaStar className="text-amber-400 text-xs" />
        </>
      ),
      badgeStyle: "bg-amber-50 text-amber-700",
      value: "12",
      unit: "100% نجاح",
      unitStyle: "text-xs font-bold text-emerald-600",
      title: "الأعمال والطلبات المكتملة",
      footerIcon: <LuShieldCheck className="text-emerald-600 text-sm" />,
      footerText: "مغطاة بالضمان الذهبي 30 يوماً",
    },
    // بصمه
    {
      icon: <LuTag />,
      iconBg: "bg-sky-50 text-sky-500",
      badge: "جديدة الآن",
      badgeStyle: "bg-sky-50 text-sky-600",
      badgeDotColor: "bg-sky-500",
      value: "5",
      title: "عروض الأسعار المعلقة",
      footerIcon: <LuEye className="text-sky-500 text-sm" />,
      footerText: "أقل عرض يبدأ من 150 ج.م ",
    },
    {
      icon: <LuWallet />,
      iconBg: "bg-violet-50 text-violet-600",
      badge: "محفظة مهارتي",
      badgeStyle: "bg-indigo-50 text-indigo-700",
      value: "3,450",
      unit: "ج.م",
      unitStyle: "text-sm font-medium text-slate-500",
      title: "إجمالي المصروفات على الصيانة",
      footerIcon: <LuLock className="text-emerald-600 text-sm" />,
      footerText: "دفع آمن معتمد ومفوتر ضريبياً",
    },
  ];
//   بصمه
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

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش

// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش
// كل حاجه يدوي ي علوق محدش يراجع ورايا علشان مركبوش


export default MainCards;
