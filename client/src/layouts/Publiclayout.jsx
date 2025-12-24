import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";

const Publiclayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Outlet />
    </div>
  );
};

export default Publiclayout;
