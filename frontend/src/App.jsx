import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import { useState, useEffect, useCallback } from "react";
import ControlPanalMain from "./components/tuffaha_components/control-panal/ControlPanalMain.jsx";

const App = () => {
  const [log, isLoggedIn] = useState(false);
  const [user, setUser] = useState({});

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
        <Route
          path="/ControlPanalMain"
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