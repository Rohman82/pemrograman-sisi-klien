import { useNavigate, Navigate, Link } from "react-router-dom";
import Card from "../components/molecules/Card";
import Form from "../components/molecules/Form";
import { login } from "../services/authService";
import { pesanError } from "../services/api";
import { notifSukses, notifGagal } from "../helpers/toast";

const fields = [
  { id: "email", label: "Email", type: "email", placeholder: "Masukkan email" },
  {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "Masukkan password",
  },
];

function LoginPage() {
  const navigate = useNavigate();

  // Kalau sudah login, tidak perlu ke halaman login lagi
  if (localStorage.getItem("user")) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleLogin = async ({ email, password }) => {
    try {
      // Cek email dan password ke API (Axios)
      const user = await login(email.trim(), password);

      if (!user) {
        notifGagal("Login gagal. Email atau password salah.");
        return;
      }

      // Simpan sesi login di localStorage
      localStorage.setItem(
        "user",
        JSON.stringify({ id: user.id, nama: user.nama, email: user.email })
      );
      notifSukses(`Login berhasil. Selamat datang, ${user.nama}!`);
      navigate("/admin/dashboard", { replace: true });
    } catch (e) {
      notifGagal(pesanError(e, "Login gagal."));
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink-900 text-center">
        Login
      </h1>
      <p className="text-sm text-ink-500 mt-1 mb-6 text-center">
        Masuk untuk mengelola data kampus.
      </p>

      <Card>
        <Form fields={fields} onSubmit={handleLogin} submitText="Login" submitSize="full">
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-ink-700">
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-ink-300 accent-ink-900"
              />
              Ingat saya
            </label>
            <a href="#" className="text-ink-700 font-medium hover:underline">
              Lupa password?
            </a>
          </div>
        </Form>

        <p className="text-center text-xs text-ink-500 mt-5">
          Belum punya akun?{" "}
          <Link to="/register" className="text-ink-900 font-semibold hover:underline">
            Daftar
          </Link>
        </p>
      </Card>
    </div>
  );
}

export default LoginPage;
