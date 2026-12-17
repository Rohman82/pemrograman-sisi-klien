import Icon from "./Icon";

const variants = {
  primary: "bg-ink-900 text-white hover:bg-ink-800",
  secondary: "bg-white text-ink-900 border border-ink-300 hover:bg-ink-50",
  info: "bg-white text-ink-700 border border-ink-100 hover:border-ink-300 hover:bg-ink-50",
  warning: "bg-saffron-100 text-ink-900 border border-saffron-500/40 hover:bg-saffron-100/60",
  danger: "bg-white text-brick-600 border border-brick-600/25 hover:bg-brick-50",
};

const sizes = {
  sm: "text-xs px-2.5 py-1.5 rounded-md",
  md: "text-sm px-4 py-2 rounded-lg",
  full: "w-full text-sm py-2.5 rounded-lg",
};

function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron-500 ${variants[variant]} ${sizes[size]}`}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

export default Button;
