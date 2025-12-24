import { Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/Publiclayout";
import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Signup from "../pages/Signup";

const MainRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
    </Routes>
  );
};

export default MainRoutes;
