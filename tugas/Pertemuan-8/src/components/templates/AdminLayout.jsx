import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../organisms/Sidebar";
import Header from "../organisms/Header";
import Footer from "../organisms/Footer";
import { konfirmasiLogout } from "../../helpers/swal";
import { notifSukses } from "../../helpers/toast";

const halaman = {
  "/admin/dashboard": { title: "Dashboard", subtitle: "Ringkasan data kampus" },
  "/admin/mahasiswa": { title: "Mahasiswa", subtitle: "Kelola data mahasiswa" },
  "/admin/dosen": { title: "Dosen", subtitle: "Kelola data dosen" },
  "/admin/matakuliah": { title: "Mata Kuliah", subtitle: "Kelola data mata kuliah" },
};

function getHalaman(pathname) {
  if (pathname.startsWith("/admin/mahasiswa/")) {
    return { title: "Detail Mahasiswa", subtitle: "Informasi lengkap mahasiswa" };
  }
  return halaman[pathname] ?? { title: "Admin", subtitle: "" };
}

// Layout khusus halaman Admin: Sidebar + Header + konten (Outlet) + Footer
function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") ?? "null");
  const { title, subtitle } = getHalaman(pathname);

  const handleLogout = async () => {
    // Konfirmasi logout (SweetAlert2)
    const setuju = await konfirmasiLogout();
    if (!setuju) return;

    localStorage.removeItem("user");
    navigate("/login", { replace: true });
    notifSukses("Anda berhasil logout.");
  };

  return (
    <div className="flex min-h-screen bg-ink-50 font-sans text-ink-900">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={title}
          subtitle={subtitle}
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
