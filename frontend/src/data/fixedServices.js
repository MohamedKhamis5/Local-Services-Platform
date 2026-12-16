import { categories } from "../services/orders";
export const serviceCategories = Object.entries(categories).map(
  ([key, name]) => ({ key, name }),
);
