import { FaCalendarCheck, FaUsers, FaShieldAlt } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "اختر الخدمة وحدد الموعد",
    description:
      "حدد نوع العطل أو الصيانة المطلوبة، وأرفق صور المشكلة إن وجدت، ثم اختر الوقت واليوم المناسب لك في دقيقة واحدة.",
    icon: FaCalendarCheck,
    badgeColor: "bg-blue-600",
    iconBg: "bg-blue-50 dark:bg-blue-500/10",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: 2,
    title: "اختر المهني المعتمد والمقيم",
    description:
      "استعرض ملفات المهنيين الموثقين، واطّلع على تقييمات العملاء الحقيقية وأسعارهم الشفافة، واختر الأنسب لك.",
    icon: FaUsers,
    badgeColor: "bg-[#C2410C]",
    iconBg: "bg-orange-50 dark:bg-orange-500/10",
    iconColor: "text-orange-700 dark:text-orange-400",
  },
  {
    id: 3,
    title: "إنجاز متقن ودفع آمن بضمان",
    description:
      "يصل المهني في الوقت المحدد وينفذ العمل بإتقان تام، ولا يتم تحرير المبلغ إلا بعد موافقتك، مع ضمان 30 يومًا.",
    icon: FaShieldAlt,
    badgeColor: "bg-teal-700",
    iconBg: "bg-teal-50 dark:bg-teal-500/10",
    iconColor: "text-teal-700 dark:text-teal-400",
  },
];
export default steps;