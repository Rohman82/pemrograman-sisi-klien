import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "./components/templates/AuthLayout";
import AdminLayout from "./components/templates/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import Mahasiswa from "./pages/Mahasiswa/Mahasiswa";
import MahasiswaDetail from "./pages/Mahasiswa/MahasiswaDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout Auth: dipakai halaman Login */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protected Route: halaman admin hanya untuk user yang sudah login */}
        <Route element={<ProtectedRoute />}>
          {/* Layout Admin + Nested Route */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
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
