import { Link } from "react-router-dom";
import {
  LuZap,
  LuSun,
  LuFileText,
  LuHeadset,
  LuMapPin,
  LuChevronLeft,
} from "react-icons/lu";

const QuickActions = ({ user, log }) => {
  const actions = [
    {
      title: "طلب فني",
      subtitle: "حدد موعد الزيارة",
      icon: <LuSun className="text-lg" />,
      iconBg: "bg-orange-100/80 text-orange-500",
    },
    {
      title: "الحجوزات والمدفوعات",
      subtitle: "متابعة الدفع النقدي",
      icon: <LuFileText className="text-lg" />,
      iconBg: "bg-sky-100/80 text-sky-600",
    },
    {
      title: "الأسئلة الشائعة",
      subtitle: "المساعدة في استخدام المنصة",
      icon: <LuHeadset className="text-lg" />,
      iconBg: "bg-emerald-100/80 text-emerald-600",
    },
    {
      title: "إدارة وتحديث العناوين",
      subtitle:
        log && user?.city
          ? `${user.city} - العنوان الافتراضي`
          : "المنزل - العنوان الرئيسي",
      icon: <LuMapPin className="text-lg" />,
      iconBg: "bg-slate-200/70 text-slate-600",
    },
  ];

  return (
    <div
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm"
    >
      {/* الهيدر */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-extrabold text-slate-900">
          إجراءات سريعة
        </h2>
        <LuZap className="text-sky-500 text-lg" />
      </div>

      {/* الأزرار */}
      <div className="space-y-3">
        {actions.map((item, idx) => (
          <Link
            key={idx}
            to={["/create-request","/my-requests","/faq","/profile"][idx]}
            className="w-full flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-100 transition text-right cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
              >
                {item.icon}
              </div>

              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#006B96] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>

            <LuChevronLeft className="text-slate-400 group-hover:text-slate-700 group-hover:-translate-x-0.5 transition shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;