import Button from "../atoms/Button";

function Header({ title, userName, onLogout }) {
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      <h1 className="text-lg font-bold">{title}</h1>
      <div className="flex items-center gap-3">
        {userName && <span className="text-sm text-gray-600">{userName}</span>}
        <Button variant="secondary" size="sm" onClick={onLogout}>
          Logout
        </Button>
        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
      </div>
    </header>
  );
}

export default Header;
