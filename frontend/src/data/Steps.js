import { FaCalendarCheck, FaUsers, FaShieldAlt } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "اختر الخدمة وحدد الموعد",
    description:
      "حدد نوع العطل أو الصيانة المطلوبة، وأرفق صور المشكلة إن وجدت، ثم اختر الوقت واليوم المناسب لك في دقيقة واحدة.",
    icon: FaCalendarCheck,
    badgeColor: "bg-blue-500",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    id: 2,
    title: "اختر المهني المعتمد والمقيم",
    description:
      "استعرض ملفات المهنيين الموثقين، واطّلع على تقييمات العملاء الحقيقية وأسعارهم الشفافة، واختر الأنسب لك.",
    icon: FaUsers,
    badgeColor: "bg-orange-500",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    id: 3,
    title: "إنجاز متقن ودفع آمن بضمان",
    description:
      "يصل المهني في الوقت المحدد وينفذ العمل بإتقان تام، ولا يتم تحرير المبلغ إلا بعد موافقتك، مع ضمان 30 يومًا.",
    icon: FaShieldAlt,
    badgeColor: "bg-teal-500",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
];
export default steps;