function Input({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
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
      className={
        className ??
        "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 read-only:bg-gray-100 read-only:text-gray-500"
      }
      {...rest}
    />
  );
}

export default Input;
