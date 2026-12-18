function StatusBadge({ aktif }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        aktif
          ? "bg-leaf-50 text-leaf-600 ring-1 ring-leaf-600/20"
          : "bg-ink-50 text-ink-500 ring-1 ring-ink-300/60"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${aktif ? "bg-leaf-600" : "bg-ink-300"}`} />
      {aktif ? "Aktif" : "Tidak aktif"}
    </span>
  );
}

export default StatusBadge;
