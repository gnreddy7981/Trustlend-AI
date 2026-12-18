import { Navigate, useLocation } from "react-router-dom";
import { hasDemoSession } from "../services/authService.js";

function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!hasDemoSession()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
