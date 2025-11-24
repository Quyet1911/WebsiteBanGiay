import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@components/user/Navbar/Navbar";
import Footer from "@components/user/Footer/Footer";

const UserLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 container min-vh-100 mb-5">
        <div className="container-fluid">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserLayout;
