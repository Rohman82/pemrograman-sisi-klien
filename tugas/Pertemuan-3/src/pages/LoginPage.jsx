import { useNavigate } from "react-router-dom";
import Card from "../components/molecules/Card";
import Form from "../components/molecules/Form";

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

  const handleLogin = () => {
    // Belum ada autentikasi sungguhan, langsung diarahkan ke halaman admin
    navigate("/admin/mahasiswa");
  };

  return (
    <Card
      title="Login"
      titleClassName="text-2xl font-bold text-blue-600 text-center"
      className="p-8"
    >
      <Form fields={fields} onSubmit={handleLogin} submitText="Login" submitSize="full">
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              defaultChecked
              className="rounded border-gray-300 text-blue-600"
            />
            Ingat saya
          </label>
          <a href="#" className="text-blue-600 hover:underline">
            Lupa password?
          </a>
        </div>
      </Form>

      <p className="text-center text-xs text-gray-700 mt-5">
        Belum punya akun?{" "}
        <a href="#" className="text-blue-600 hover:underline">
          Daftar
        </a>
      </p>
    </Card>
  );
}

export default LoginPage;
