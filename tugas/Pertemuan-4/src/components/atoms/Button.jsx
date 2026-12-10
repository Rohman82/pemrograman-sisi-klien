const variants = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  secondary: "bg-gray-400 hover:bg-gray-500 text-white",
  warning: "bg-yellow-500 hover:bg-yellow-600 text-white",
  danger: "bg-red-600 hover:bg-red-700 text-white",
  info: "bg-teal-600 hover:bg-teal-700 text-white",
};

const sizes = {
  sm: "text-xs px-3 py-1 rounded",
  md: "text-sm px-4 py-2 rounded",
  full: "w-full text-sm font-semibold py-2.5 rounded-lg",
};

function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${variants[variant]} ${sizes[size]} cursor-pointer transition-colors`}
    >
      {children}
    </button>
  );
}

export default Button;
