import { useNavigate, Navigate, Link } from "react-router-dom";
import Card from "../components/molecules/Card";
import Form from "../components/molecules/Form";
import { emailTerdaftar, register } from "../services/authService";
import { pesanError } from "../services/api";
import { notifSukses, notifGagal } from "../helpers/toast";

const fields = [
  { id: "nama", label: "Nama lengkap", type: "text", placeholder: "Masukkan nama lengkap" },
  { id: "email", label: "Email", type: "email", placeholder: "nama@mail.com" },
  { id: "password", label: "Password", type: "password", placeholder: "Minimal 6 karakter" },
  { id: "konfirmasi", label: "Konfirmasi password", type: "password", placeholder: "Ulangi password" },
];

// Validasi form registrasi
function validate(v) {
  const err = {};

  if (!v.nama.trim()) err.nama = "Nama wajib diisi.";

  if (!v.email.trim()) {
    err.email = "Email wajib diisi.";
  } else if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) {
    err.email = "Format email tidak valid.";
  }

  if (!v.password) {
    err.password = "Password wajib diisi.";
  } else if (v.password.length < 6) {
    err.password = "Password minimal 6 karakter.";
  }

  if (v.konfirmasi !== v.password) {
    err.konfirmasi = "Konfirmasi password tidak sama.";
  }

  return err;
}

function RegisterPage() {
  const navigate = useNavigate();

  if (localStorage.getItem("user")) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleRegister = async ({ nama, email, password }) => {
    try {
      // Email harus unik: cek ke API sebelum menyimpan
      if (await emailTerdaftar(email.trim())) {
        notifGagal("Email sudah terdaftar. Gunakan email lain.");
        return;
      }

      await register({ nama: nama.trim(), email: email.trim(), password });
      notifSukses("Registrasi berhasil. Silakan login.");
      navigate("/login");
    } catch (e) {
      notifGagal(pesanError(e, "Registrasi gagal."));
    }
  };

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink-900 text-center">
        Registrasi
      </h1>
      <p className="text-sm text-ink-500 mt-1 mb-6 text-center">
        Buat akun baru untuk masuk ke panel admin.
      </p>

      <Card>
        <Form
          fields={fields}
          validate={validate}
          onSubmit={handleRegister}
          submitText="Daftar"
          submitSize="full"
        />

        <p className="text-center text-xs text-ink-500 mt-5">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-ink-900 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
}

export default RegisterPage;
