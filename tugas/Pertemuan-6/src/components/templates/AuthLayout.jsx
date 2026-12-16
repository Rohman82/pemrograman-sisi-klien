import { Outlet } from "react-router-dom";

const garis = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
};

// Layout khusus halaman Auth (Login)
function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-ink-50 font-sans text-ink-900">
      <aside
        className="hidden lg:flex flex-col justify-between p-12 bg-ink-900 text-white"
        style={garis}
      >
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-md bg-saffron-500 text-ink-900 grid place-items-center font-display font-bold">
            A
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">Admin</span>
        </div>

        <div className="max-w-md">
          <h2 className="font-display text-4xl font-semibold leading-tight">
            Data mahasiswa tertata rapi di satu tempat.
          </h2>
          <p className="mt-4 text-ink-300 leading-relaxed">
            Tambah, ubah, dan pantau status mahasiswa tanpa lembar kerja yang berserakan.
          </p>
        </div>

        <p className="text-sm text-ink-300">Tugas Pemrograman Sisi Klien</p>
      </aside>

      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
