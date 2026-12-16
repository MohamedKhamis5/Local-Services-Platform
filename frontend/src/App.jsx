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
    overview: "/admin",
    users: "/admin/users",
    disputes: "/admin/disputes",
  };

  const checkAuth = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:3000/api/me?optional=1", {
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
  const guard = (role, el) =>
    !log ? (
      <Navigate to="/login" />
    ) : role && role !== user.role ? (
      <Navigate to="/" />
    ) : (
      el
    );
  return (
    <>
      <Header log={log} user={user} />
      <Routes>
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
          element={<Home log={log} user={user} isLoggedIn={isLoggedIn} />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLoginSuccess={checkAuth} />} />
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
