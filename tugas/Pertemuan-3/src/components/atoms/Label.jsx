function Label({ htmlFor, children, className }) {
  return (
    <label
      htmlFor={htmlFor}
      className={className ?? "block text-sm font-medium text-gray-700 mb-1"}
    >
      {children}
    </label>
  );
}

export default Label;
