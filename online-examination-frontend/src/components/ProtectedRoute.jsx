import { Navigate, Outlet } from "react-router-dom";
import { useApp } from "../context/AppContext";

// Protect a page from users who are not logged in or have the wrong role.
export default function ProtectedRoute({ allowedRoles }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to={`/${currentUser.role.toLowerCase()}`} replace />;
  }
  return <Outlet />;
}