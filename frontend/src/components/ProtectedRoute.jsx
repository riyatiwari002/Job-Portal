import { Navigate } from "react-router-dom";
import { getUser, getToken } from "../utils/helpers";

export default function ProtectedRoute({ children, role }) {
  const token = getToken();
  const user = getUser();

  if (!token) return <Navigate to="/login" replace />;
  if (role && user?.role !== role) return <Navigate to="/" replace />;

  return children;
}
