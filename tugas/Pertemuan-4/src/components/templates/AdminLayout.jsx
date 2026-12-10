import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../organisms/Sidebar";
import Header from "../organisms/Header";
import Footer from "../organisms/Footer";

const titles = {
  "/admin/dashboard": "Dashboard",
  "/admin/mahasiswa": "Mahasiswa",
};

function getTitle(pathname) {
  if (pathname.startsWith("/admin/mahasiswa/")) return "Detail Mahasiswa";
  return titles[pathname] ?? "Admin";
}

// Layout khusus halaman Admin: Sidebar + Header + konten (Outlet) + Footer
function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") ?? "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header
          title={getTitle(pathname)}
          userName={user?.nama}
          onLogout={handleLogout}
        />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default AdminLayout;
