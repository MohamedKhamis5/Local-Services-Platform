import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState,useEffect } from "react";
const App = () => {
  const [log,isLoggedIn] = useState(false); 
  const [user,setUser] = useState({})
  useEffect(()=>{
      fetch('http://localhost:3000/api/me',{credentials:'include'}).then(
      async(response)=>{
        if(response.ok)  {
          const data = await response.json();
          const user = data.user;
          setUser(user);
          isLoggedIn(true);
        }else{
          isLoggedIn(false);        
        }
      }
      )
    },[])
  return (
    <>
      <Header log={log} user={user} />
      <Routes>
        <Route path="/" element={<Home log={log} user={user} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
