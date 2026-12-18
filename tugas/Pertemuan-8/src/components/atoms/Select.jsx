function Select({ id, value, onChange, children, className }) {
  return (
    <select
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      className={
        className ??
        "w-full px-3 py-2 border border-ink-300 rounded-lg text-sm text-ink-900 bg-white focus:outline-none focus:ring-2 focus:ring-saffron-500/50 focus:border-ink-700"
      }
    >
      {children}
    </select>
  );
}

export default Select;
