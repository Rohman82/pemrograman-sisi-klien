function Label({ htmlFor, children, className }) {
  return (
    <label
      htmlFor={htmlFor}
      className={className ?? "block text-sm font-medium text-ink-700 mb-1.5"}
    >
      {children}
    </label>
  );
}

export default Label;
