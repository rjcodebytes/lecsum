import { Routes, Route } from "react-router-dom";
import Userlayout from "../layouts/Userlayout";
import Dashboard from "../pages/user/Dashboard";
import ProtectedRoute from "../components/common/ProtectedRoute";

const UserRoutes = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Userlayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default UserRoutes;
