import { NavLink } from "react-router-dom";

const menu = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "🏠" },
  { to: "/admin/mahasiswa", label: "Mahasiswa", icon: "🎓" },
];

function Sidebar() {
  return (
    <aside className="w-56 bg-blue-900 text-white shrink-0 hidden sm:block">
      <div className="px-6 py-4 text-xl font-bold border-b border-blue-800">
        Admin
      </div>
      <nav className="mt-4 text-sm">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-2 px-6 py-3 ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-blue-100 hover:bg-blue-800"
              }`
            }
          >
            <span>{item.icon}</span> {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
