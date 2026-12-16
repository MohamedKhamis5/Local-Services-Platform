import { categories } from "../services/orders";
export const portfolioCategories = Object.entries(categories).map(
  ([key, name]) => ({ key, name }),
);
export const badgeColors = {
  orange: "bg-orange-100 text-orange-700",
  sky: "bg-sky-50 text-[#00658f]",
  slate: "bg-slate-100 text-slate-600",
};
