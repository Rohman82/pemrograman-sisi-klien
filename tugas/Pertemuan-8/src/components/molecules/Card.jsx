function Card({ title, subtitle, action, flush = false, className = "", children }) {
  return (
    <section className={`bg-white rounded-xl border border-ink-100 ${className}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-ink-100">
          <div>
            {title && (
              <h2 className="font-display text-lg font-semibold text-ink-900">{title}</h2>
            )}
            {subtitle && <p className="text-xs text-ink-500 mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={flush ? "" : "p-6"}>{children}</div>
    </section>
  );
}

export default Card;
