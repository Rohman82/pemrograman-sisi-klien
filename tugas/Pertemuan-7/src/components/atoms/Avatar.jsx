const warna = [
  "bg-sky-100 text-sky-800",
  "bg-saffron-100 text-amber-800",
  "bg-leaf-50 text-leaf-600",
  "bg-violet-100 text-violet-800",
  "bg-brick-50 text-brick-600",
  "bg-ink-100 text-ink-700",
];

const ukuran = {
  sm: "w-8 h-8 text-xs rounded-full",
  md: "w-9 h-9 text-sm rounded-full",
  lg: "w-16 h-16 text-xl rounded-xl",
};

// Lingkaran inisial nama (tanpa foto)
function Avatar({ nama = "", size = "md" }) {
  const inisial =
    nama
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((kata) => kata[0]?.toUpperCase())
      .join("") || "?";
  const indeks = [...nama].reduce((a, c) => a + c.charCodeAt(0), 0) % warna.length;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center font-semibold ${ukuran[size]} ${warna[indeks]}`}
    >
      {inisial}
    </span>
  );
}

export default Avatar;
