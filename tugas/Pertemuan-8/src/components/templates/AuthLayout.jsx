import { Outlet } from "react-router-dom";

// Layout khusus halaman Auth (Login)
function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ink-50 font-sans text-ink-900">
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
