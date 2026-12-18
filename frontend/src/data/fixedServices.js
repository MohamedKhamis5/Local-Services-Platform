import { CATEGORIES } from "../config/categories";


export const serviceCategories = CATEGORIES.map((c) => ({ key: c.key, name: c.label }));