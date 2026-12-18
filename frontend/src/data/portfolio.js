

import { CATEGORIES } from "../config/categories";


export const portfolioCategories = CATEGORIES.map((c) => ({ key: c.key, name: c.label }));


export const badgeColors = {
  orange: "bg-orange-100 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400",
  sky: "bg-sky-50 dark:bg-sky-500/10 text-[#00658f] dark:text-sky-400",
  slate: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
};