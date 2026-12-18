import { lazyPage } from "./lib/lazyPage";


export const Login = lazyPage(() => import("./pages/login"));
export const Signup = lazyPage(() => import("./pages/signup"));
export const ServicesExplore = lazyPage(() => import("./components/khamis_components/services-explore/servicesexplore"));
export const ProviderProfile = lazyPage(() => import("./components/khamis_components/provider-profile/providerprofile"));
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

export const BrowseOrders = lazyPage(() => import("./components/mostafa_components/browse-orders/browseorders"));
export const SubmitQuote = lazyPage(() => import("./components/mostafa_components/submit-quote/submitquote"));
export const ProOnboarding = lazyPage(() => import("./pages/proonboarding"));
export const ProJobs = lazyPage(() => import("./pages/projobs"));
export const ManageServices = lazyPage(() => import("./components/mostafa_components/manage-services/manageservices"));
export const Portfolio = lazyPage(() => import("./components/mostafa_components/portfolio/portfolio"));
export const Reviews = lazyPage(() => import("./components/khamis_components/reviews/reviews"));

export const AdminDashboard = lazyPage(() => import("./components/shetaya_components/admin-dashboard/admindashboard"));
export const AdminUsers = lazyPage(() => import("./components/shetaya_components/users-management/adminusers"));
export const AdminDisputes = lazyPage(() => import("./components/shetaya_components/admin-disputes/admindisputes"));


const ENTRY_PAGES = {
  services: ServicesExplore,
  providers: ProviderProfile,
  login: Login,
  signup: Signup,
  about: AboutPage,
  join: JoinCraftsmanPage,
  faq: FaqTermsPage,
  terms: FaqTermsPage
};


export const preloadPage = (pathname) =>
ENTRY_PAGES[pathname.split("/")[1]]?.preload().catch(() => {}) ?? Promise.resolve();