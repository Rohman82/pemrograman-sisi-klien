import { useState, useEffect } from "react";
import Card from "../../components/molecules/Card";
import Button from "../../components/atoms/Button";
import Input from "../../components/atoms/Input";
import Icon from "../../components/atoms/Icon";
import MahasiswaModal from "./MahasiswaModal";
import MahasiswaTable from "./MahasiswaTable";
import { bacaMahasiswa, simpanMahasiswa } from "../../utils/mahasiswaStorage";
import { konfirmasiHapus, konfirmasiUpdate } from "../../helpers/swal";
import { notifSukses, notifGagal } from "../../helpers/toast";

// Komponen utama halaman Mahasiswa: menyimpan state dan semua logika data
function Mahasiswa() {
  // state data mahasiswa
  const [mahasiswa, setMahasiswa] = useState(bacaMahasiswa);
  // state mahasiswa yang sedang dipilih untuk diedit (null = mode tambah)
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  // state modal
  const [isModalOpen, setModalOpen] = useState(false);
  // state tambahan: kata kunci pencarian
  const [keyword, setKeyword] = useState("");

  // Simpan ke localStorage supaya halaman Detail menampilkan data yang sama
  useEffect(() => {
    simpanMahasiswa(mahasiswa);
  }, [mahasiswa]);

  // Tambah mahasiswa baru ke state mahasiswa
  const storeMahasiswa = (data) => {
    setMahasiswa((prev) => [...prev, data]);
  };

  // Update mahasiswa berdasarkan nim
  const updateMahasiswa = (nim, data) => {
    setMahasiswa((prev) => prev.map((m) => (m.nim === nim ? { ...m, ...data } : m)));
  };

  // Hapus mahasiswa berdasarkan nim
  const deleteMahasiswa = (nim) => {
    setMahasiswa((prev) => prev.filter((m) => m.nim !== nim));
  };

  const openAddModal = () => {
    setSelectedMahasiswa(null);
    setModalOpen(true);
  };

  const openEditModal = (nim) => {
    const dipilih = mahasiswa.find((m) => m.nim === nim);
    setSelectedMahasiswa(dipilih ?? null);
    setModalOpen(true);
  };

  // Jika ada mahasiswa terpilih maka update (dengan konfirmasi), jika tidak maka tambah baris baru.
  // Mengembalikan true kalau data diproses, false kalau dibatalkan atau gagal.
  const handleSubmit = async (data) => {
    try {
      if (selectedMahasiswa) {
        const setuju = await konfirmasiUpdate(data.nama);
        if (!setuju) return false;

        updateMahasiswa(selectedMahasiswa.nim, data);
        notifSukses(`Data ${data.nama} berhasil diperbarui.`);
      } else {
        storeMahasiswa(data);
        notifSukses(`Mahasiswa ${data.nama} berhasil ditambahkan.`);
      }
      return true;
    } catch {
      notifGagal(
        selectedMahasiswa
          ? "Gagal memperbarui data mahasiswa."
          : "Gagal menambahkan mahasiswa."
      );
      return false;
    }
  };

  const handleDelete = async (nim) => {
    const target = mahasiswa.find((m) => m.nim === nim);
    if (!target) {
      notifGagal("Gagal menghapus: data mahasiswa tidak ditemukan.");
      return;
    }

    // Konfirmasi hapus (SweetAlert2)
    const setuju = await konfirmasiHapus(target.nama);
    if (!setuju) return;

    try {
      deleteMahasiswa(nim);
      notifSukses(`Data ${target.nama} berhasil dihapus.`);
    } catch {
      notifGagal("Gagal menghapus data mahasiswa.");
    }
  };

  // Filter pencarian berdasarkan nama atau NIM
  const hasilCari = mahasiswa.filter((m) => {
    const kata = keyword.trim().toLowerCase();
    return m.nama.toLowerCase().includes(kata) || m.nim.toLowerCase().includes(kata);
  });

  return (
    <>
      <Card
        title="Daftar mahasiswa"
        subtitle={`${hasilCari.length} dari ${mahasiswa.length} data`}
        flush
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Icon
                name="search"
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink-300"
              />
              <Input
                id="cari"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Cari nama atau NIM"
                className="w-60 pl-9 pr-3 py-2 text-sm border border-ink-300 rounded-lg bg-white placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-saffron-500/50 focus:border-ink-700"
              />
            </div>
            <Button icon="plus" onClick={openAddModal}>
              Tambah mahasiswa
            </Button>
          </div>
        }
      >
        <MahasiswaTable
          mahasiswa={hasilCari}
          openEditModal={openEditModal}
          onDelete={handleDelete}
        />
      </Card>

      <MahasiswaModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedMahasiswa={selectedMahasiswa}
        mahasiswa={mahasiswa}
      />
    </>
  );
}

export default Mahasiswa;
