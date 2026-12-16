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
import {
  ServicesExplorePage,
  AboutPage,
  JoinCraftsmanPage,
  FaqTermsPage,
  NotFoundPage,
} from "./pages/PublicPages";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { useState, useEffect, useCallback } from "react";
import ControlPanalMain from "./components/tuffaha_components/control-panal/ControlPanalMain.jsx";
import CreateRequestMain from "./components/tuffaha_components/create-request/CreateRequestMain.jsx";
import MyOrdersMain from "./components/tuffaha_components/my-orders/MyOrdersMain.jsx";
import OrderDetailsMain from "./components/tuffaha_components/order-details/OrderDetailsMain.jsx";
import CompareOffersMain from "./components/tuffaha_components/compare-offers/CompareOffersMain.jsx";
import CheckoutMain from "./components/tuffaha_components/checkout/CheckoutMain.jsx";

const App = () => {
  const [log, isLoggedIn] = useState(false);
  const [user, setUser] = useState({});
  const adminRoutes = {
    overview: "/admin",
    users: "/admin/users",
    disputes: "/admin/disputes",
  };

  const checkAuth = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:3000/api/me", {
        credentials: "include",
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        isLoggedIn(true);
      } else {
        setUser({});
        isLoggedIn(false);
      }
    } catch (err) {
      console.error(err);
      setUser({});
      isLoggedIn(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <>
      <Header log={log} user={user} />
      <Routes>
        <Route
          path="/"
          element={<Home log={log} user={user} isLoggedIn={isLoggedIn} />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLoginSuccess={checkAuth} />} />
        <Route path="/services" element={<ServicesExplorePage />} />
        <Route path="/services/:category" element={<ServicesExplorePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/join" element={<JoinCraftsmanPage />} />
        <Route path="/faq" element={<FaqTermsPage mode="faq" />} />
        <Route path="/terms" element={<FaqTermsPage mode="terms" />} />
        <Route
          path="/dashboard"
          element={<ControlPanalMain log={log} user={user} />}
        />
        <Route
          path="/browse-orders"
          element={<BrowseOrders log={log} user={user} />}
        />
        <Route
          path="/submit-quote/:id"
          element={<SubmitQuote log={log} user={user} />}
        />
        <Route path="/manage-services" element={<ManageServices />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route
          path="/admin"
          element={
            <AdminDashboard log={log} user={user} routes={adminRoutes} />
          }
        />
        <Route
          path="/admin/users"
          element={<AdminUsers log={log} user={user} routes={adminRoutes} />}
        />
        <Route
          path="/admin/disputes"
          element={<AdminDisputes log={log} user={user} routes={adminRoutes} />}
        />
        <Route
          path="/create-request"
          element={<CreateRequestMain log={log} user={user} />}
        />
        <Route
          path="/orders"
          element={<MyOrdersMain log={log} user={user} />}
        />
        <Route
          path="/orders/:id"
          element={<OrderDetailsMain log={log} user={user} />}
        />
        <Route
          path="/orders/:id/compare"
          element={<CompareOffersMain log={log} user={user} />}
        />
        <Route
          path="/checkout/:orderId/:offerId"
          element={<CheckoutMain log={log} user={user} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;