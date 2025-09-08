import React, { useState } from "react";
import Navbar from "./Navbar/Navbar.jsx";
import { Routes, Route } from "react-router-dom";   
import Home from "./Pages/Home/Home.jsx";                
import Cart from "./Pages/Cart/Cart.jsx"; 
import PlaceOrder from "./Pages/placeOrder/placeOrder.jsx"; 
import Footer from './components/Footer/Footer';
import LoginPopup from "./components/LoginPopup/LoginPopup.jsx";

const App = () => {
  const[showLogin,setShowLogin]=useState(false)
  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}
    <div style={{ paddingTop: "25px" }} className="app">
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/cart' element={<Cart/>} />
        <Route path="/order" element={<PlaceOrder />} />
      </Routes>   
    </div>
    <Footer/>
    </>
  );
};

export default App;
