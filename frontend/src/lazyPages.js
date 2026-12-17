import { lazyPage } from "./lib/lazyPage";

// الرئيسية بس في التحميل الأول، وكل صفحة تانية بتتحمل لما المستخدم يفتحها
export const Login = lazyPage(() => import("./pages/login"));
export const Signup = lazyPage(() => import("./pages/signup"));
export const ServicesExplore = lazyPage(() => import("./pages/servicesexplore"));
export const ProviderProfile = lazyPage(() => import("./pages/providerprofile"));
const publicPage = (name) => lazyPage(() => import("./pages/PublicPages").then((m) => ({ default: m[name] })));
export const AboutPage = publicPage("AboutPage");
export const JoinCraftsmanPage = publicPage("JoinCraftsmanPage");
export const FaqTermsPage = publicPage("FaqTermsPage");
export const NotFoundPage = publicPage("NotFoundPage");

export const ControlPanalMain = lazyPage(() => import("./components/tuffaha_components/control-panal/ControlPanalMain.jsx"));
export const CustomerProfile = lazyPage(() => import("./pages/customerprofile"));
export const CreateRequestMain = lazyPage(() => import("./components/tuffaha_components/create-request/CreateRequestMain.jsx"));
export const MyOrdersMain = lazyPage(() => import("./components/tuffaha_components/my-orders/MyOrdersMain.jsx"));
export const OrderDetailsMain = lazyPage(() => import("./components/tuffaha_components/order-details/OrderDetailsMain.jsx"));
export const CompareOffersMain = lazyPage(() => import("./components/tuffaha_components/compare-offers/CompareOffersMain.jsx"));
export const CheckoutMain = lazyPage(() => import("./components/tuffaha_components/checkout/CheckoutMain.jsx"));

export const BrowseOrders = lazyPage(() => import("./pages/browseorders"));
export const SubmitQuote = lazyPage(() => import("./pages/submitquote"));
export const ProOnboarding = lazyPage(() => import("./pages/proonboarding"));
export const ProJobs = lazyPage(() => import("./pages/projobs"));
export const ManageServices = lazyPage(() => import("./pages/manageservices"));
export const Portfolio = lazyPage(() => import("./pages/portfolio"));
export const Reviews = lazyPage(() => import("./pages/reviews"));

export const AdminDashboard = lazyPage(() => import("./pages/admindashboard"));
export const AdminUsers = lazyPage(() => import("./pages/adminusers"));
export const AdminDisputes = lazyPage(() => import("./pages/admindisputes"));

// الصفحات العامة اللي ممكن يبدأ منها الزائر (نفس ROUTE_CHUNKS في vite.config.js)
const ENTRY_PAGES = {
  services: ServicesExplore,
  providers: ProviderProfile,
  login: Login,
  signup: Signup,
  about: AboutPage,
  join: JoinCraftsmanPage,
  faq: FaqTermsPage,
  terms: FaqTermsPage,
};

// تجهيز الصفحة المفتوحة قبل أول رسم، ولو التحميل فشل الـ ErrorBoundary بيتعامل معاه
export const preloadPage = (pathname) =>
  ENTRY_PAGES[pathname.split("/")[1]]?.preload().catch(() => {}) ?? Promise.resolve();
