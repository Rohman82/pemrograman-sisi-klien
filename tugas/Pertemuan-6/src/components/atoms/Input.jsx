function Input({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  invalid = false,
  className,
  ...rest
}) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      aria-invalid={invalid || undefined}
      className={
        className ??
        `w-full px-3 py-2 border rounded-lg text-sm text-ink-900 placeholder-ink-300 bg-white focus:outline-none focus:ring-2 focus:ring-saffron-500/50 focus:border-ink-700 read-only:bg-ink-50 read-only:text-ink-500 ${
          invalid ? "border-brick-600" : "border-ink-300"
        }`
      }
      {...rest}
    />
  );
}

export default Input;
