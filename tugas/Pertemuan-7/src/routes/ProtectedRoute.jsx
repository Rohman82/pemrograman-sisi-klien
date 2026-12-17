import { Navigate, Outlet } from "react-router-dom";

// Halaman admin hanya bisa dibuka kalau sudah login (ada data user di localStorage)
function ProtectedRoute() {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
