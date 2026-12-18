import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./components/templates/AuthLayout";
import AdminLayout from "./components/templates/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import Mahasiswa from "./pages/Mahasiswa/Mahasiswa";
import MahasiswaDetail from "./pages/Mahasiswa/MahasiswaDetail";
import Dosen from "./pages/Dosen/Dosen";
import MataKuliah from "./pages/MataKuliah/MataKuliah";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout Auth: dipakai halaman Login dan Registrasi */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Protected Route: halaman admin hanya untuk user yang sudah login */}
        <Route element={<ProtectedRoute />}>
          {/* Layout Admin + Nested Route */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="dosen" element={<Dosen />} />
            <Route path="matakuliah" element={<MataKuliah />} />
            <Route path="mahasiswa">
              <Route index element={<Mahasiswa />} />
              {/* Router parameter: /admin/mahasiswa/:nim */}
              <Route path=":nim" element={<MahasiswaDetail />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
