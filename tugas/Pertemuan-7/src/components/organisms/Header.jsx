import Button from "../atoms/Button";

function Header({ title, subtitle, userName, onLogout }) {
  return (
    <header className="h-16 px-6 bg-white border-b border-ink-100 flex items-center justify-between">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-900 leading-tight">
          {title}
        </h1>
        {subtitle && <p className="text-xs text-ink-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {userName && <span className="hidden md:inline text-sm text-ink-700">{userName}</span>}
        <Button variant="secondary" size="sm" icon="logout" onClick={onLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
}

export default Header;
