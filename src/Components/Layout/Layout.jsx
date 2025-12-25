import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer  from "../Footer/Footer";
import Scrolltotop from "../Scrolltotop/Scrolltotop";

const Layout = () => {
  return (
    <>
    <Scrolltotop/>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
