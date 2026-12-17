// التصنيفات الثمانية المعتمدة (قرار 2) — مصدر واحد لكل الصفحات
// ⚠️ متزامن مع CATEGORIES في backend/config/locale.js
import {
  LuWrench,
  LuZap,
  LuSnowflake,
  LuHammer,
  LuPaintbrush,
  LuWashingMachine,
  LuSparkles,
  LuTrees,
} from "react-icons/lu";

export const CATEGORIES = [
  { key: "plumbing", label: "سباكة وتمديدات صحية", short: "سباكة", emoji: "🚰", icon: LuWrench, color: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-400" },
  { key: "electricity", label: "كهرباء وإنارة", short: "كهرباء", emoji: "⚡", icon: LuZap, color: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400" },
  { key: "cooling", label: "تكييف وتبريد", short: "تكييف", emoji: "❄️", icon: LuSnowflake, color: "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-400" },
  { key: "carpentry", label: "نجارة وأثاث", short: "نجارة", emoji: "🪚", icon: LuHammer, color: "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400" },
  { key: "paint", label: "نقاشة ودهانات", short: "نقاشة", emoji: "🎨", icon: LuPaintbrush, color: "bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400" },
  { key: "devices", label: "أجهزة منزلية", short: "أجهزة", emoji: "🔌", icon: LuWashingMachine, color: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300" },
  { key: "cleaning", label: "تنظيف منازل", short: "تنظيف", emoji: "🧹", icon: LuSparkles, color: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" },
  { key: "gardening", label: "حدائق وتنسيق", short: "حدائق", emoji: "🌿", icon: LuTrees, color: "bg-lime-50 dark:bg-lime-500/10 text-lime-700 dark:text-lime-400" },
];

export const CATEGORY_KEYS = CATEGORIES.map((c) => c.key);
export const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.label]));
export const CATEGORY_SHORT = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.short]));

export const getCategory = (key) =>
  CATEGORIES.find((c) => c.key === key) || {
    key,
    label: key || "خدمة عامة",
    short: key || "عام",
    emoji: "🛠️",
    icon: LuWrench,
    color: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
  };

export const categoryLabel = (key) => getCategory(key).label;
