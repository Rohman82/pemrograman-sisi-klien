function Header({ title }) {
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      <h1 className="text-lg font-bold">{title}</h1>
      <div className="w-8 h-8 rounded-full bg-gray-300"></div>
    </header>
  );
}

export default Header;
