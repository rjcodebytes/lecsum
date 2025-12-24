import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/user/Sidebar";
import Header from "../components/user/Header";

const Userlayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Userlayout;
