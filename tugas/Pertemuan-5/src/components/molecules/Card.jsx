function Card({ title, action, titleClassName, children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h2
              className={`${titleClassName ?? "font-semibold text-gray-800"} ${
                action ? "" : "w-full"
              }`}
            >
              {title}
            </h2>
          )}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export default Card;
