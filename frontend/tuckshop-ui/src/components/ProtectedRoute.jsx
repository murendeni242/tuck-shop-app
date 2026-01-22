import { Navigate } from "react-router-dom";
import { isAuthenticated, getUserRole } from "../utils/auth";

const ProtectedRoute = ({ children, roles }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (roles && roles.length > 0) {
    const role = getUserRole();
    if (!role || !roles.includes(role)) {
      return <Navigate to="/products" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
