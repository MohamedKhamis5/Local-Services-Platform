import {
  ServicesExplorePage,
  AboutPage,
  JoinCraftsmanPage,
  FaqTermsPage,
  NotFoundPage,
} from "./pages/PublicPages";
import MyOrdersMain from "./components/tuffaha_components/my-orders/MyOrdersMain";
import OrderDetailsMain from "./components/tuffaha_components/order-details/OrderDetailsMain";
import CompareOffersMain from "./components/tuffaha_components/compare-offers/CompareOffersMain";
import CheckoutMain from "./components/tuffaha_components/checkout/CheckoutMain";
import CreateRequestMain from "./components/tuffaha_components/create-request/CreateRequestMain";
import { Directory, Professional, Inbox } from "./pages/Directory";
import "./theme.css";
import { base } from "./services/api";
import { Navigate } from "react-router-dom";
import { Profile, Create, Requests, Details, Booking } from "./pages/Market";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import AdminDashboard from "./pages/admindashboard";
import AdminUsers from "./pages/adminusers";
import AdminDisputes from "./pages/admindisputes";
import BrowseOrders from "./pages/browseorders";
import SubmitQuote from "./pages/submitquote";
import ManageServices from "./pages/manageservices";
import Portfolio from "./pages/portfolio";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { useState, useEffect, useCallback } from "react";
import ControlPanalMain from "./components/tuffaha_components/control-panal/ControlPanalMain.jsx";

const App = () => {
  const [log, isLoggedIn] = useState(null);
  const [user, setUser] = useState({});
  const adminRoutes = {
    orders: "/admin/orders",
    overview: "/admin",
    users: "/admin/users",
    disputes: "/admin/disputes",
  };

  const checkAuth = useCallback(async () => {
    try {
      const response = await fetch(base + "/api/me?optional=1", {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        if (!data.user) {
          setUser({});
          isLoggedIn(false);
          return;
        }
        setUser(data.user);
        isLoggedIn(true);
      } else {
        setUser({});
        isLoggedIn(false);
      }
    } catch {
      setUser({});
      isLoggedIn(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(checkAuth);
  }, [checkAuth]);

  if (log === null) return <p>جار التحميل…</p>;
  const start =
    user.role === "admin"
      ? "/admin"
      : user.role === "provider"
        ? user.profession
          ? "/browse-orders"
          : "/provider-setup"
        : "/dashboard";
  const guard = (role, el) =>
    !log ? (
      <Navigate to="/login" />
    ) : (role === "provider" && !user.profession && el.type !== Profile) ||
      (role && role !== user.role) ? (
      <Navigate to={start} replace />
    ) : (
      el
    );
  return (
    <>
      <Header log={log} user={user} />
      <Routes>
        <Route path="/services" element={<Directory />} />
        <Route path="/providers/:id" element={<Professional user={user} />} />
        <Route
          path="/providers/:id/reviews"
          element={<Professional reviews user={user} />}
        />
        <Route
          path="/notifications"
          element={guard(null, <Inbox user={user} />)}
        />
        <Route
          path="/admin/orders"
          element={guard("admin", <AdminDashboard routes={adminRoutes} />)}
        />
        <Route
          path="/orders"
          element={guard("customer", <MyOrdersMain log={log} user={user} />)}
        />
        <Route
          path="/orders/:id"
          element={guard(
            "customer",
            <OrderDetailsMain log={log} user={user} />,
          )}
        />
        <Route
          path="/orders/:id/compare"
          element={guard(
            "customer",
            <CompareOffersMain log={log} user={user} />,
          )}
        />
        <Route
          path="/checkout/:orderId/:offerId"
          element={guard("customer", <CheckoutMain log={log} user={user} />)}
        />
        <Route
          path="/requests/new"
          element={guard(
            "customer",
            <CreateRequestMain log={log} user={user} />,
          )}
        />
        <Route path="/services/:category" element={<ServicesExplorePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/join" element={<JoinCraftsmanPage />} />
        <Route path="/faq" element={<FaqTermsPage />} />
        <Route path="/terms" element={<FaqTermsPage mode="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route
          path="/profile"
          element={guard(
            "customer",
            <Profile user={user} refresh={checkAuth} />,
          )}
        />
        <Route
          path="/provider-setup"
          element={guard(
            "provider",
            <Profile user={user} refresh={checkAuth} />,
          )}
        />
        <Route path="/create-request" element={guard("customer", <Create />)} />
        <Route
          path="/my-requests"
          element={guard("customer", <Requests user={user} />)}
        />
        <Route
          path="/my-requests/:id"
          element={guard("customer", <Details />)}
        />
        <Route
          path="/compare/:id"
          element={guard("customer", <Details compare />)}
        />
        <Route
          path="/booking/:id"
          element={guard(null, <Booking user={user} />)}
        />
        <Route
          path="/"
          element={
            log ? (
              <Navigate to={start} replace />
            ) : (
              <Home log={log} user={user} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            log ? (
              <Navigate to={start} replace />
            ) : (
              <Signup onLoginSuccess={checkAuth} />
            )
          }
        />
        <Route
          path="/login"
          element={
            log ? (
              <Navigate to={start} replace />
            ) : (
              <Login onLoginSuccess={checkAuth} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={guard(
            "customer",
            <ControlPanalMain log={log} user={user} />,
          )}
        />
        <Route
          path="/browse-orders"
          element={guard("provider", <BrowseOrders log={log} user={user} />)}
        />
        <Route
          path="/submit-quote/:id"
          element={guard("provider", <SubmitQuote log={log} user={user} />)}
        />
        <Route
          path="/manage-services"
          element={guard("provider", <ManageServices />)}
        />
        <Route path="/portfolio" element={guard("provider", <Portfolio />)} />
        <Route
          path="/admin"
          element={guard(
            "admin",
            <AdminDashboard log={log} user={user} routes={adminRoutes} />,
          )}
        />
        <Route
          path="/admin/users"
          element={guard(
            "admin",
            <AdminUsers log={log} user={user} routes={adminRoutes} />,
          )}
        />
        <Route
          path="/admin/disputes"
          element={guard(
            "admin",
            <AdminDisputes log={log} user={user} routes={adminRoutes} />,
          )}
        />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
