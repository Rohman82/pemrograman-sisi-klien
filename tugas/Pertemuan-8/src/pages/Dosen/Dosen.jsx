import { useState } from "react";
import Card from "../../components/molecules/Card";
import DataState from "../../components/molecules/DataState";
import Button from "../../components/atoms/Button";
import Input from "../../components/atoms/Input";
import Icon from "../../components/atoms/Icon";
import DosenModal from "./DosenModal";
import DosenTable from "./DosenTable";
import { useCrud } from "../../hooks/useCrud";
import { dosenService } from "../../services/dosenService";
import { mataKuliahService } from "../../services/mataKuliahService";
import { pesanError } from "../../services/api";
import { konfirmasiHapus, konfirmasiUpdate } from "../../helpers/swal";
import { notifSukses, notifGagal } from "../../helpers/toast";

// Halaman CRUD Dosen: state dan logika data (Axios)
function Dosen() {
  const { data: dosen, setData: setDosen, loading, error, muat } = useCrud(dosenService);
  const [selectedDosen, setSelectedDosen] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const openAddModal = () => {
    setSelectedDosen(null);
    setModalOpen(true);
  };

  const openEditModal = (id) => {
    setSelectedDosen(dosen.find((d) => d.id === id) ?? null);
    setModalOpen(true);
  };

  // Tambah (POST) atau update (PUT). Mengembalikan false kalau dibatalkan atau gagal.
  const handleSubmit = async (data) => {
    try {
      if (selectedDosen) {
        const setuju = await konfirmasiUpdate(data.nama);
        if (!setuju) return false;

        const diperbarui = await dosenService.update(selectedDosen.id, { id: selectedDosen.id, ...data });
        setDosen((prev) => prev.map((d) => (d.id === selectedDosen.id ? diperbarui : d)));
        notifSukses(`Data ${data.nama} berhasil diperbarui.`);
      } else {
        const baru = await dosenService.create({ id: data.nidn, ...data });
        setDosen((prev) => [...prev, baru]);
        notifSukses(`Dosen ${data.nama} berhasil ditambahkan.`);
      }
      return true;
    } catch (e) {
      notifGagal(
        pesanError(e, selectedDosen ? "Gagal memperbarui data dosen." : "Gagal menambahkan dosen.")
      );
      return false;
    }
  };

  // Hapus dosen (DELETE), kecuali masih mengampu mata kuliah
  const handleDelete = async (id) => {
    const target = dosen.find((d) => d.id === id);
    if (!target) {
      notifGagal("Gagal menghapus: data dosen tidak ditemukan.");
      return;
    }

    try {
      const diampu = await mataKuliahService.getByDosen(id);
      if (diampu.length > 0) {
        notifGagal(`${target.nama} masih mengampu ${diampu.length} mata kuliah, tidak bisa dihapus.`);
        return;
      }

      const setuju = await konfirmasiHapus(target.nama, "dosen");
      if (!setuju) return;

      await dosenService.remove(id);
      setDosen((prev) => prev.filter((d) => d.id !== id));
      notifSukses(`Data ${target.nama} berhasil dihapus.`);
    } catch (e) {
      notifGagal(pesanError(e, "Gagal menghapus data dosen."));
    }
  };

  const hasilCari = dosen.filter((d) => {
    const kata = keyword.trim().toLowerCase();
    return d.nama.toLowerCase().includes(kata) || d.nidn.toLowerCase().includes(kata);
  });

  return (
    <>
      <Card
        title="Daftar dosen"
        subtitle={`${hasilCari.length} dari ${dosen.length} data`}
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
                placeholder="Cari nama atau NIDN"
                className="w-60 pl-9 pr-3 py-2 text-sm border border-ink-300 rounded-lg bg-white placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-saffron-500/50 focus:border-ink-700"
              />
            </div>
            <Button icon="plus" onClick={openAddModal}>
              Tambah dosen
            </Button>
          </div>
        }
      >
        <DataState loading={loading} error={error} onRetry={muat}>
          <DosenTable dosen={hasilCari} openEditModal={openEditModal} onDelete={handleDelete} />
        </DataState>
      </Card>

      <DosenModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedDosen={selectedDosen}
        dosen={dosen}
      />
    </>
  );
}

export default Dosen;
