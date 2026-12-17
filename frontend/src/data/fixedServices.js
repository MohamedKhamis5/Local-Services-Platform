import { CATEGORIES } from "../config/categories";

// نفس التصنيفات الـ 8 الموحدة في المنصة
export const serviceCategories = CATEGORIES.map((c) => ({ key: c.key, name: c.label }));
