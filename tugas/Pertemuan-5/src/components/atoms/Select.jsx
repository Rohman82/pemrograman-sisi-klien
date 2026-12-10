function Select({ id, value, onChange, children, className }) {
  return (
    <select
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      className={
        className ??
        "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      }
    >
      {children}
    </select>
  );
}

export default Select;
