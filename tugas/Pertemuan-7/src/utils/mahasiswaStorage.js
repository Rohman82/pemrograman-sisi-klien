import dataAwal from "../data/mahasiswa.json";

const KEY = "mahasiswa";

// Ambil data: dari localStorage kalau ada, kalau belum pakai data JSON dummy.
// Supaya halaman Detail bisa menampilkan data yang sama dengan halaman Mahasiswa.
export function bacaMahasiswa() {
  try {
    const tersimpan = localStorage.getItem(KEY);
    if (tersimpan) {
      return JSON.parse(tersimpan).map((m) => ({ ...m, status: m.status ?? true }));
    }
  } catch {
    // abaikan, pakai data awal
  }
  return dataAwal;
}

export function simpanMahasiswa(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // abaikan kalau penyimpanan penuh atau diblokir browser
  }
}
