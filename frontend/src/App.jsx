import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { useState, useEffect, useCallback } from "react";
import ControlPanalMain from "./components/tuffaha_components/control-panal/ControlPanalMain.jsx";

// 1. دالة لجلب بيانات المستخدم فقط بدون تعديل الـ State
const fetchCurrentUser = async () => {
  const response = await fetch("http://localhost:3000/api/me", {
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Unauthorized");
  }
  const data = await response.json();
  return data.user;
};

const App = () => {
  const [log, isLoggedIn] = useState(false);
  const [user, setUser] = useState({});

  // 2. تُستخدم عند نجاح تسجيل الدخول (Event Handler)
  const checkAuth = useCallback(async () => {
    try {
      const userData = await fetchCurrentUser();
      setUser(userData);
      isLoggedIn(true);
    } catch (err) {
      console.error(err);
      setUser({});
      isLoggedIn(false);
    }
  }, []);

  // 3. تحديث الـ State يتم هنا بشكل غير متزامن داخل then/catch
  useEffect(() => {
    let ignore = false;

    fetchCurrentUser()
      .then((userData) => {
        if (!ignore) {
          setUser(userData);
          isLoggedIn(true);
        }
      })
      .catch((err) => {
        console.error(err);
        if (!ignore) {
          setUser({});
          isLoggedIn(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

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
        <Route
          path="/dashboard"
          element={
            <ControlPanalMain log={log} user={user} isLoggedIn={isLoggedIn} />
          }
        />
      </Routes>
      <Footer />
    </>
  );
};

export default App;