import { NavLink } from "react-router-dom";
import Icon from "../atoms/Icon";
import Avatar from "../atoms/Avatar";

const menu = [
  { to: "/admin/dashboard", label: "Dashboard", icon: "home" },
  { to: "/admin/mahasiswa", label: "Mahasiswa", icon: "users" },
  { to: "/admin/dosen", label: "Dosen", icon: "teacher" },
  { to: "/admin/matakuliah", label: "Mata Kuliah", icon: "book" },
];

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user") ?? "null");

  return (
    <aside className="w-60 bg-ink-900 text-ink-300 shrink-0 hidden sm:flex flex-col">
      <div className="h-16 px-5 flex items-center gap-3 border-b border-white/10">
        <span className="w-8 h-8 rounded-md bg-saffron-500 text-ink-900 grid place-items-center font-display font-bold">
          A
        </span>
        <span className="font-display text-lg font-semibold text-white tracking-tight">
          Admin
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `relative flex items-center gap-3 px-3 py-2.5 rounded-md font-medium transition-colors ${
                isActive
                  ? "bg-white/10 text-white before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-full before:bg-saffron-500"
                  : "hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon name={item.icon} className="w-[18px] h-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {user && (
        <div className="p-4 border-t border-white/10 flex items-center gap-3">
          <Avatar nama={user.nama} size="sm" />
          <div className="min-w-0">
            <p className="text-sm text-white truncate">{user.nama}</p>
            <p className="text-xs text-ink-300 truncate">{user.email}</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
