import { Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NewServiceRequest from "./pages/NewServiceRequest";
import Dashboard from "./pages/controlpanal";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";
import CompareOffers from "./pages/CompareOffers";
import ConfirmBooking from "./pages/ConfirmBooking";

const App = () => {
  const acceptOrderOffer = (orderId, offer) => {
    setOrders((prev) => {
      const updated = prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "assigned",
              statusLabel: "تم تعيين المهني (Assigned)",
              statusBadgeClass:
                "bg-sky-50 text-[#006B96] border border-sky-200/70",
              acceptedOfferId: offer.id,
              technician: {
                name: offer.name,
                verified: true,
                rating: String(offer.rating),
                reviews: offer.reviews ? `${offer.reviews} تقييم ممتاز` : offer.completedJobs || "تقييم ممتاز",
                agreedPrice: `${offer.price} ر.س`,
                avatar: offer.avatar,
              },
            }
          : o,
      );
      localStorage.setItem("maharati_orders", JSON.stringify(updated));
      return updated;
    });
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) => {
      const updated = prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "cancelled",
              statusLabel: "تم إلغاء الطلب",
              statusBadgeClass:
                "bg-red-50 text-red-600 border border-red-200/70",
            }
          : o,
      );
      localStorage.setItem("maharati_orders", JSON.stringify(updated));
      return updated;
    });
  };
  const [log, isLoggedIn] = useState(false);
  const [user, setUser] = useState({});

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("maharati_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetch("http://localhost:3000/api/me", { credentials: "include" })
      .then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          setUser(data.user || {});
          isLoggedIn(true);
        } else {
          isLoggedIn(false);
        }
      })
      .catch(() => {
        isLoggedIn(false);
      });
  }, []);

  const addOrder = (newOrder) => {
    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      localStorage.setItem("maharati_orders", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <>
      <Header log={log} user={user} orders={orders} />
      <Routes>
        <Route path="/" element={<Home log={log} user={user} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={<Dashboard log={log} user={user} orders={orders} />}
        />
        <Route
          path="/new-order"
          element={
            <NewServiceRequest log={log} user={user} onAddOrder={addOrder} />
          }
        />
        <Route
          path="/orders"
          element={<MyOrders log={log} user={user} orders={orders} />}
        />
        <Route
          path="/orders/:orderId"
          element={
            <OrderDetails
              log={log}
              user={user}
              orders={orders}
              onAcceptOffer={acceptOrderOffer}
              onCancelOrder={cancelOrder}
            />
          }
        />
        <Route
          path="/orders/:orderId/compare"
          element={
            <CompareOffers orders={orders} onAcceptOffer={acceptOrderOffer} />
          }
        />
        <Route
          path="/orders/:orderId/checkout"
          element={
            <ConfirmBooking orders={orders} onAcceptOffer={acceptOrderOffer} />
          }
        />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
