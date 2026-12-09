import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../organisms/Sidebar";
import Header from "../organisms/Header";
import Footer from "../organisms/Footer";

const titles = {
  "/admin/dashboard": "Dashboard",
  "/admin/mahasiswa": "Mahasiswa",
};

// Layout khusus halaman Admin: Sidebar + Header + konten + Footer
function AdminLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header title={titles[pathname] ?? "Admin"} />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default AdminLayout;
