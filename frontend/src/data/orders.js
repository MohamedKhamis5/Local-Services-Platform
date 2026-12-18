
import { CURRENCY } from "../config/locale";
import { CATEGORIES } from "../config/categories";

export const currency = CURRENCY;


export const tabs = [
{ key: "all", name: "جميع الطلبات" },
{ key: "urgent", name: "طلبات عاجلة اليوم" },
{ key: "plumbing", name: "سباكة وتمديدات" },
{ key: "cooling", name: "تكييف وتبريد" },
{ key: "electricity", name: "كهرباء وإنارة" },
{ key: "carpentry", name: "نجارة وأثاث" }];



export const categories = [
{ key: "all", name: "جميع التخصصات" },
...CATEGORIES.map((c) => ({ key: c.key, name: c.label }))];