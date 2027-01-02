import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
const ProtectedLayout = () => {
  return (
    <>
      <Navbar /> {/* Common Navbar only for protected pages */}
      <Outlet /> {/* Child routes like Dashboard, ContextPage */}
      <Footer/>
    </>
  );
};

export default ProtectedLayout;
