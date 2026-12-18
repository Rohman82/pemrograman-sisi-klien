import Swal from "sweetalert2";

const warna = {
  utama: "#12203b", // ink
  bahaya: "#c93b4b", // brick
  batal: "#6b7a99",
};

// Dialog konfirmasi dasar. Mengembalikan true kalau pengguna menekan tombol konfirmasi.
export async function konfirmasi({
  title,
  text,
  icon = "question",
  confirmText = "Ya",
  cancelText = "Batal",
  confirmColor = warna.utama,
  focusCancel = false,
}) {
  const hasil = await Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: confirmColor,
    cancelButtonColor: warna.batal,
    reverseButtons: true,
    focusCancel,
  });

  return hasil.isConfirmed;
}

// Konfirmasi logout user
export const konfirmasiLogout = () =>
  konfirmasi({
    title: "Keluar dari akun?",
    text: "Anda perlu login lagi untuk membuka halaman admin.",
    icon: "question",
    confirmText: "Ya, logout",
  });

// Konfirmasi hapus data (mahasiswa, dosen, mata kuliah)
export const konfirmasiHapus = (nama, jenis = "mahasiswa") =>
  konfirmasi({
    title: `Hapus ${jenis}?`,
    text: `Data ${nama} akan dihapus dan tidak bisa dikembalikan.`,
    icon: "warning",
    confirmText: "Ya, hapus",
    confirmColor: warna.bahaya,
    focusCancel: true,
  });

// Konfirmasi sebelum menyimpan perubahan data
export const konfirmasiUpdate = (nama) =>
  konfirmasi({
    title: "Simpan perubahan?",
    text: `Data ${nama} akan diperbarui.`,
    icon: "question",
    confirmText: "Ya, simpan",
  });
