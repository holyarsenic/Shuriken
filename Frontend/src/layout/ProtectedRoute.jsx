import { Navigate, Outlet } from "react-router-dom";
import { User } from "../context/user";

const ProtectedRoute = () => {
  const { user } = User();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;