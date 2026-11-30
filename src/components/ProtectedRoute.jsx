import { Navigate, Outlet } from "react-router-dom";
import Loader from "../components/Loader";

function ProtectedRoute({ user, loading }) {
  if (loading) {
    return <Loader message="Please wait..." />;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
