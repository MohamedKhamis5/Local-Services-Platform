import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { CATEGORY_LABELS } from "../config/categories";

const BRAND = "مهارتي";
const HOME_TITLE = `${BRAND} | منصة الخدمات المنزلية والمهنية`;

// عناوين ووصف الصفحات العامة (اللي محركات البحث بتأرشفها)
const PUBLIC = {
  "/": [null, "احجز سباك أو كهربائي أو فني تكييف أو نجار معتمد في مدينتك. انشر طلبك، قارن عروض الأسعار والتقييمات، وادفع بأمان مع ضمان مهارتي 30 يومًا على العمل."],
  "/services": ["استكشاف الخدمات", "تصفح خدمات السباكة والكهرباء والتكييف والنجارة والتنظيف بأسعار واضحة، وقارن تقييمات المهنيين المعتمدين في مدينتك."],
  "/about": ["عن مهارتي", "مهارتي بتربطك بمهنيين اتراجعت هويتهم وخبرتهم، مع عروض أسعار واضحة وضمان 30 يومًا على العمل."],
  "/join": ["انضم كمهني", "سجّل كمهني في مهارتي، استقبل طلبات الصيانة القريبة منك، وقدّم عروض أسعارك بحرية."],
  "/faq": ["الأسئلة الشائعة", "إجابات عن الضمان الذهبي ومواعيد الدفع وطريقة عمل منصة مهارتي."],
  "/terms": ["الشروط والأحكام وسياسة الضمان", "شروط استخدام منصة مهارتي وسياسة الضمان والدفع."],
  "/login": ["تسجيل الدخول", "سجّل دخولك لمهارتي لمتابعة طلباتك وعروض الأسعار."],
  "/signup": ["إنشاء حساب جديد", "أنشئ حساب عميل أو مهني في مهارتي وابدأ في دقايق."],
};

// الصفحات الخاصة: أول بادئة مطابقة (الأطول الأول)
const PRIVATE = [
  ["/admin/users", "إدارة المستخدمين"],
  ["/admin/disputes", "بلاغات النزاعات"],
  ["/admin", "لوحة الإدارة"],
  ["/dashboard", "لوحة التحكم"],
  ["/profile", "الملف الشخصي"],
  ["/create-request", "طلب خدمة جديدة"],
  ["/orders", "طلباتي"],
  ["/checkout", "تأكيد الحجز والدفع"],
  ["/browse-orders", "تصفح الطلبات"],
  ["/submit-quote", "تقديم عرض سعر"],
  ["/pro/onboarding", "ملف الاعتماد"],
  ["/pro/jobs", "أعمالي"],
  ["/manage-services", "خدماتي"],
  ["/portfolio", "معرض أعمالي"],
  ["/reviews", "التقييمات والآراء"],
];

const metaFor = (path) => {
  if (PUBLIC[path]) return { title: PUBLIC[path][0], description: PUBLIC[path][1], index: true };
  const category = path.startsWith("/services/") && CATEGORY_LABELS[path.slice("/services/".length)];
  if (category) {
    return { title: category, description: `قارن أسعار وتقييمات مهنيي ${category} المعتمدين في مدينتك، واحجز بأمان مع ضمان مهارتي.`, index: true };
  }
  if (path.startsWith("/providers/")) return { title: "ملف المهني", description: PUBLIC["/services"][1], index: true };
  const page = PRIVATE.find(([prefix]) => path === prefix || path.startsWith(`${prefix}/`));
  return { title: page ? page[1] : "الصفحة غير موجودة", description: PUBLIC["/"][1], index: false };
};

// يرجّع العنصر، ويعمله لو مش موجود
const headTag = (selector, tag, attrs) => {
  const found = document.head.querySelector(selector);
  if (found) return found;
  const el = Object.assign(document.createElement(tag), attrs);
  document.head.append(el);
  return el;
};

export const setPageTitle = (title) => {
  document.title = title ? `${title} | ${BRAND}` : HOME_TITLE;
};

// عنوان التابة والوصف والـ canonical مع كل تنقل، والرجوع لأول الصفحة
export function usePageMeta() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, "$1");
    const { title, description, index } = metaFor(path);
    setPageTitle(title);
    headTag('meta[name="description"]', "meta", { name: "description" }).content = description;
    headTag('meta[name="robots"]', "meta", { name: "robots" }).content = index ? "index, follow" : "noindex";
    headTag('link[rel="canonical"]', "link", { rel: "canonical" }).href = window.location.origin + path;
  }, [pathname]);

  useEffect(() => {
    // زرار الرجوع بيحافظ على مكان الصفحة، والروابط اللي فيها # بتنزل لقسمها
    if (navigationType !== "POP" && !hash) window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);
}
