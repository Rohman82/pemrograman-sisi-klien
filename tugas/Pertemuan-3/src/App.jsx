import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./components/templates/AuthLayout";
import AdminLayout from "./components/templates/AdminLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import MahasiswaPage from "./pages/MahasiswaPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout Auth: dipakai halaman Login */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Layout Admin: dipakai halaman Dashboard dan Mahasiswa */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="mahasiswa" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="mahasiswa" element={<MahasiswaPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
