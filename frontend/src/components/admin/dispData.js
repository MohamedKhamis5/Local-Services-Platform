import {
  LuBanknote,
  LuHandshake,
  LuMessageCircleQuestion,
  LuUndo2,
  LuWrench,
  LuX,
} from "react-icons/lu";
import { downloadCsv } from "./helpers.jsx";

const tabList = [
  { key: "all", name: "جميع النزاعات" },
  { key: "investigating", name: "قيد التحقيق والفحص" },
  { key: "awaiting", name: "بانتظار الأطراف" },
  { key: "urgent", name: "عاجل" },
  { key: "closed", name: "تم الفصل والإغلاق" },
];

const statusColor = {
  open: "bg-red-50 text-red-600",
  investigating: "bg-sky-50 text-sky-700",
  awaiting: "bg-orange-50 text-orange-600",
  closed: "bg-emerald-50 text-emerald-600",
};

const statusName = {
  open: "مفتوح",
  investigating: "قيد التحقيق",
  awaiting: "بانتظار الأطراف",
  closed: "تم الفصل",
};

const actions = [
  {
    key: "refund",
    name: "استرداد كامل للعميل وإنهاء المهمة",
    icon: LuUndo2,
    color: "bg-orange-500 text-white",
    done: "تم استرداد المبلغ للعميل",
  },
  {
    key: "fix",
    name: "صرف المبلغ للفني + إلزام بالإصلاح الفوري",
    icon: LuWrench,
    color: "bg-sky-500 text-white",
    done: "تم الصرف للفني مع إلزامه بالإصلاح",
  },
  {
    key: "pay",
    name: "صرف المبلغ للفني وإغلاق النزاع",
    icon: LuBanknote,
    color: "chip text-slate-700",
    done: "تم الصرف للفني",
  },
  {
    key: "split",
    name: "تسوية ودية 50/50",
    icon: LuHandshake,
    color: "chip text-slate-700",
    done: "تمت التسوية 50/50",
  },
  {
    key: "info",
    name: "طلب معلومات إضافية من الأطراف",
    icon: LuMessageCircleQuestion,
    color: "chip text-slate-700",
    done: "تم طلب معلومات إضافية",
  },
  {
    key: "reject",
    name: "رفض البلاغ وإغلاقه",
    icon: LuX,
    color: "chip text-red-600",
    done: "تم رفض البلاغ",
  },
];

const exportDisputesCsv = (list) => {
  const head = [
    "الكود",
    "العنوان",
    "الحالة",
    "المبلغ",
    "العميل",
    "الفني",
    "رقم الطلب",
  ];
  const rows = list.map((d) => [
    d.code,
    d.title,
    statusName[d.status],
    d.amount,
    d.client && d.client.name,
    d.pro && d.pro.name,
    d.requestNo,
  ]);
  downloadCsv("disputes.csv", head, rows);
};

export { tabList, statusColor, statusName, actions, exportDisputesCsv };
