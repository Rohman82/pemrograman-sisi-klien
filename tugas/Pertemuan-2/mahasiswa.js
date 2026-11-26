const listMahasiswa = [
  {
    nim: "20211003",
    nama: "Siti Aminah",
    aktif: true,
    matkul: [
      { nama: "Pemrograman Sisi Klien", sks: 3, tugas: 90, uts: 85, uas: 88 },
      { nama: "Basis Data", sks: 3, tugas: 80, uts: 75, uas: 78 },
    ],
  },
  {
    nim: "20211001",
    nama: "Budi Santoso",
    aktif: false,
    matkul: [
      { nama: "Pemrograman Sisi Klien", sks: 3, tugas: 70, uts: 65, uas: 60 },
      { nama: "Basis Data", sks: 3, tugas: 60, uts: 55, uas: 50 },
    ],
  },
  {
    nim: "20211002",
    nama: "Andi Pratama",
    aktif: true,
    matkul: [
      { nama: "Pemrograman Sisi Klien", sks: 3, tugas: 85, uts: 80, uas: 82 },
      { nama: "Basis Data", sks: 3, tugas: 72, uts: 70, uas: 68 },
    ],
  },
];

// =====================================================
// BAGIAN 1 - Objek Mahasiswa
// =====================================================
const mahasiswa = {
  // Menampilkan semua data mahasiswa
  show() {
    if (listMahasiswa.length === 0) {
      console.log("Data mahasiswa kosong.");
      return;
    }
    console.table(
      listMahasiswa.map((m) => ({
        NIM: m.nim,
        Nama: m.nama,
        Status: m.aktif ? "Aktif" : "Tidak aktif",
        "Jumlah Matkul": m.matkul.length,
      })),
    );
  },

  // Menambah mahasiswa baru (NIM tidak boleh kembar)
  add(dataBaru) {
    if (listMahasiswa.some((m) => m.nim === dataBaru.nim)) {
      console.log(`Gagal: NIM ${dataBaru.nim} sudah terdaftar.`);
      return false;
    }
    listMahasiswa.push(dataBaru);
    console.log(`Berhasil menambah ${dataBaru.nama}.`);
    return true;
  },

  // Mengupdate informasi mahasiswa tertentu berdasarkan NIM
  update(nim, dataBaru) {
    const m = listMahasiswa.find((item) => item.nim === nim);
    if (!m) {
      console.log(`Gagal: NIM ${nim} tidak ditemukan.`);
      return false;
    }
    Object.assign(m, dataBaru);
    console.log(`Berhasil mengupdate data NIM ${nim}.`);
    return true;
  },

  // Menghapus mahasiswa berdasarkan NIM
  deleteById(nim) {
    const index = listMahasiswa.findIndex((m) => m.nim === nim);
    if (index === -1) {
      console.log(`Gagal: NIM ${nim} tidak ditemukan.`);
      return false;
    }
    const [dihapus] = listMahasiswa.splice(index, 1);
    console.log(`Berhasil menghapus ${dihapus.nama}.`);
    return true;
  },

  // Menghitung total nilai satu mata kuliah dari tugas, UTS, dan UAS
  // Bobot: tugas 30%, UTS 30%, UAS 40%
  totalNilai(mk) {
    return mk.tugas * 0.3 + mk.uts * 0.3 + mk.uas * 0.4;
  },

  // Mengelompokkan nilai ke dalam kategori huruf
  kategoriNilai(total) {
    if (total >= 85) return "A";
    if (total >= 70) return "B";
    if (total >= 55) return "C";
    if (total >= 40) return "D";
    return "E";
  },

  // Menghitung Indeks Prestasi Semester (IPS) berdasarkan NIM
  IPS(nim) {
    const m = listMahasiswa.find((item) => item.nim === nim);
    if (!m) return null;

    const bobot = { A: 4, B: 3, C: 2, D: 1, E: 0 };
    let totalMutu = 0;
    let totalSks = 0;

    m.matkul.forEach((mk) => {
      const huruf = this.kategoriNilai(this.totalNilai(mk));
      totalMutu += bobot[huruf] * mk.sks;
      totalSks += mk.sks;
    });

    return totalSks === 0 ? 0 : totalMutu / totalSks;
  },

  // Menghapus semua data mahasiswa
  clear() {
    listMahasiswa.length = 0;
    console.log("Semua data mahasiswa dihapus.");
  },
};

// =====================================================
// BAGIAN 2 - Array of Object (List Mahasiswa)
// =====================================================

// Menghitung jumlah mahasiswa dalam array
function jumlahMahasiswa() {
  return listMahasiswa.length;
}

// Mengurutkan mahasiswa berdasarkan NIM (kecil ke besar)
function sortByNIM() {
  listMahasiswa.sort((a, b) => a.nim.localeCompare(b.nim));
  return listMahasiswa;
}

// Mengurutkan mahasiswa berdasarkan status (aktif dulu, lalu tidak aktif)
function sortByStatus() {
  listMahasiswa.sort((a, b) => Number(b.aktif) - Number(a.aktif));
  return listMahasiswa;
}

// Menghitung jumlah mahasiswa aktif dan tidak aktif
function jumlahAktifTidak() {
  const aktif = listMahasiswa.filter((m) => m.aktif).length;
  return { aktif, tidakAktif: listMahasiswa.length - aktif };
}

// Menghapus semua data mahasiswa dari array
function clearArray() {
  listMahasiswa.length = 0;
  console.log("Array mahasiswa dikosongkan.");
}

// Helper untuk menampilkan daftar NIM, nama, dan status secara ringkas
function tampilRingkas() {
  console.table(
    listMahasiswa.map((m) => ({
      NIM: m.nim,
      Nama: m.nama,
      Status: m.aktif ? "Aktif" : "Tidak aktif",
    })),
  );
}

// =====================================================
// PENGUJIAN (output tampil di Console)
// =====================================================
console.log("=== 1. show() ===");
mahasiswa.show();

console.log("\n=== 2. add() ===");
mahasiswa.add({
  nim: "20211004",
  nama: "Dewi Lestari",
  aktif: true,
  matkul: [
    { nama: "Pemrograman Sisi Klien", sks: 3, tugas: 95, uts: 90, uas: 92 },
    { nama: "Basis Data", sks: 3, tugas: 88, uts: 85, uas: 86 },
  ],
});
mahasiswa.add({ nim: "20211004", nama: "Coba Duplikat", aktif: true, matkul: [] });
mahasiswa.show();

console.log("\n=== 3. update() ===");
mahasiswa.update("20211001", { nama: "Budi Santoso, S.Kom" });
mahasiswa.update("99999999", { nama: "Tidak Ada" });
mahasiswa.show();

console.log("\n=== 4. deleteById() ===");
mahasiswa.deleteById("20211002");
mahasiswa.deleteById("99999999");
mahasiswa.show();

console.log("\n=== 5. totalNilai() dan kategoriNilai() ===");
const siti = listMahasiswa.find((m) => m.nim === "20211003");
console.table(
  siti.matkul.map((mk) => {
    const total = mahasiswa.totalNilai(mk);
    return {
      "Mata Kuliah": mk.nama,
      Tugas: mk.tugas,
      UTS: mk.uts,
      UAS: mk.uas,
      Total: total.toFixed(2),
      Kategori: mahasiswa.kategoriNilai(total),
    };
  }),
);

console.log("\n=== 6. IPS() ===");
listMahasiswa.forEach((m) => {
  console.log(`${m.nim} - ${m.nama}: IPS = ${mahasiswa.IPS(m.nim).toFixed(2)}`);
});

console.log("\n=== 7. jumlahMahasiswa() ===");
console.log("Jumlah mahasiswa:", jumlahMahasiswa());

console.log("\n=== 8. sortByNIM() ===");
sortByNIM();
tampilRingkas();

console.log("\n=== 9. sortByStatus() ===");
sortByStatus();
tampilRingkas();

console.log("\n=== 10. jumlahAktifTidak() ===");
const hitung = jumlahAktifTidak();
console.log(`Aktif: ${hitung.aktif}, Tidak aktif: ${hitung.tidakAktif}`);

console.log("\n=== 11. clear() ===");
mahasiswa.clear();
mahasiswa.show();

console.log("\n=== 12. clearArray() ===");
mahasiswa.add({ nim: "20211010", nama: "Data Sementara", aktif: true, matkul: [] });
console.log("Jumlah sebelum dikosongkan:", jumlahMahasiswa());
clearArray();
console.log("Jumlah sesudah dikosongkan:", jumlahMahasiswa());
