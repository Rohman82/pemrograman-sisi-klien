import { useNavigate, Navigate } from "react-router-dom";
import Card from "../components/molecules/Card";
import Form from "../components/molecules/Form";
import users from "../data/users.json";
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

  const handleLogin = ({ email, password }) => {
    // Cocokkan dengan data JSON dummy
    const user = users.find((u) => u.email === email && u.password === password);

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
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink-900 text-center">
        Login
      </h1>
      <p className="text-sm text-ink-500 mt-1 mb-6 text-center">
        Masuk untuk mengelola data mahasiswa.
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
          <a href="#" className="text-ink-900 font-semibold hover:underline">
            Daftar
          </a>
        </p>
      </Card>
    </div>
  );
}

export default LoginPage;
