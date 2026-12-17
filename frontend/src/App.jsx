import { Suspense, useState, useEffect, useCallback } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/home";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import RequireRole from "./components/common/RequireRole";
import ErrorBoundary from "./components/common/ErrorBoundary";
import { ErrorState, LoadingState } from "./components/common/States";
import { api } from "./lib/api";
import { usePageMeta } from "./lib/pageMeta";
import {
  Login,
  Signup,
  ServicesExplore,
  ProviderProfile,
  AboutPage,
  JoinCraftsmanPage,
  FaqTermsPage,
  NotFoundPage,
  ControlPanalMain,
  CustomerProfile,
  CreateRequestMain,
  MyOrdersMain,
  OrderDetailsMain,
  CompareOffersMain,
  CheckoutMain,
  BrowseOrders,
  SubmitQuote,
  ProOnboarding,
  ProJobs,
  ManageServices,
  Portfolio,
  Reviews,
  AdminDashboard,
  AdminUsers,
  AdminDisputes,
} from "./lazyPages";

// صفحات بدون الهيدر والفوتر العام (لها تصميمها الخاص)
const isBareRoute = (path) =>
  path === "/login" || path === "/signup" || path === "/admin" || path.startsWith("/admin/");

const adminRoutes = {
  overview: "/admin",
  users: "/admin/users",
  disputes: "/admin/disputes",
};

const App = () => {
  const [log, isLoggedIn] = useState(false);
  const [user, setUser] = useState({});
  const [authLoading, setAuthLoading] = useState(true);
  const [authFailed, setAuthFailed] = useState(false);
  const { pathname } = useLocation();
  usePageMeta();

  const checkAuth = useCallback(
    () =>
      // الزائر بيرجعله user: null (مش خطأ)، ولو السيرفر مش متاح بنسيب الحالة زي ما هي
      api("/api/session").then((res) => {
        if (res.ok) {
          setUser(res.data.user || {});
          isLoggedIn(Boolean(res.data.user));
        }
        setAuthFailed(!res.ok);
        setAuthLoading(false);
      }),
    []
  );

  const handleLogout = useCallback(() => {
    setUser({});
    isLoggedIn(false);
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // يلف الصفحة بحماية الدور المطلوب
  const guard = (roles, element) =>
    authFailed && !user._id ? (
      <div dir="rtl" className="max-w-3xl mx-auto px-4 py-16 min-h-[60vh]">
        <ErrorState message="تعذر الاتصال بالسيرفر، تأكد من الإنترنت وحاول تاني" onRetry={checkAuth} />
      </div>
    ) : (
      <RequireRole user={user} loading={authLoading} roles={roles}>
        {element}
      </RequireRole>
    );
  const bare = isBareRoute(pathname);
  // صفحات الدخول والإدارة فيها <main> خاص بيها
  const Main = bare ? "div" : "main";

  return (
    <>
      {!bare && <Header log={log} user={user} onLogout={handleLogout} />}
      <Main>
        <ErrorBoundary path={pathname}>
          <Suspense fallback={<LoadingState className="min-h-screen" />}>
            <Routes>
              <Route
                path="/"
                element={<Home log={log} user={user} isLoggedIn={isLoggedIn} />}
              />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login onLoginSuccess={checkAuth} />} />
              <Route path="/services" element={<ServicesExplore />} />
              <Route path="/services/:category" element={<ServicesExplore />} />
              <Route path="/providers/:id" element={<ProviderProfile user={user} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/join" element={<JoinCraftsmanPage />} />
              <Route path="/faq" element={<FaqTermsPage mode="faq" />} />
              <Route path="/terms" element={<FaqTermsPage mode="terms" />} />

              {/* العميل */}
              <Route
                path="/dashboard"
                element={guard(["customer"], <ControlPanalMain log={log} user={user} />)}
              />
              <Route
                path="/profile"
                element={guard(["customer"], <CustomerProfile user={user} onUserUpdate={checkAuth} />)}
              />
              <Route
                path="/create-request"
                element={guard(["customer"], <CreateRequestMain log={log} user={user} />)}
              />
              <Route
                path="/orders"
                element={guard(["customer"], <MyOrdersMain log={log} user={user} />)}
              />
              <Route
                path="/orders/:id"
                element={guard(["customer"], <OrderDetailsMain log={log} user={user} />)}
              />
              <Route
                path="/orders/:id/compare"
                element={guard(["customer"], <CompareOffersMain log={log} user={user} />)}
              />
              <Route
                path="/checkout/:orderId/:offerId"
                element={guard(["customer"], <CheckoutMain log={log} user={user} />)}
              />

              {/* المهني */}
              <Route
                path="/browse-orders"
                element={guard(["pro"], <BrowseOrders log={log} user={user} />)}
              />
              <Route
                path="/submit-quote/:id"
                element={guard(["pro"], <SubmitQuote log={log} user={user} />)}
              />
              <Route
                path="/pro/onboarding"
                element={guard(["pro"], <ProOnboarding user={user} onUserUpdate={checkAuth} />)}
              />
              <Route path="/pro/jobs" element={guard(["pro"], <ProJobs user={user} />)} />
              <Route path="/manage-services" element={guard(["pro"], <ManageServices />)} />
              <Route path="/portfolio" element={guard(["pro"], <Portfolio />)} />
              <Route path="/reviews" element={guard(["pro"], <Reviews user={user} />)} />

              {/* الأدمن */}
              <Route
                path="/admin"
                element={guard(["admin"], <AdminDashboard log={log} user={user} routes={adminRoutes} />)}
              />
              <Route
                path="/admin/users"
                element={guard(["admin"], <AdminUsers log={log} user={user} routes={adminRoutes} />)}
              />
              <Route
                path="/admin/disputes"
                element={guard(["admin"], <AdminDisputes log={log} user={user} routes={adminRoutes} />)}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </Main>
      {!bare && <Footer user={user} />}
    </>
  );
};

export default App;
