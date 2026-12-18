import { useState } from "react";
import Card from "../../components/molecules/Card";
import DataState from "../../components/molecules/DataState";
import Button from "../../components/atoms/Button";
import Input from "../../components/atoms/Input";
import Icon from "../../components/atoms/Icon";
import MataKuliahModal from "./MataKuliahModal";
import MataKuliahTable from "./MataKuliahTable";
import { useCrud } from "../../hooks/useCrud";
import { mataKuliahService } from "../../services/mataKuliahService";
import { dosenService } from "../../services/dosenService";
import { pesanError } from "../../services/api";
import { konfirmasiHapus, konfirmasiUpdate } from "../../helpers/swal";
import { notifSukses, notifGagal } from "../../helpers/toast";

// Halaman CRUD Mata Kuliah: state dan logika data (Axios)
function MataKuliah() {
  const mk = useCrud(mataKuliahService);
  const ds = useCrud(dosenService); // daftar dosen untuk memilih pengampu

  const mataKuliah = mk.data;
  const setMataKuliah = mk.setData;
  const dosen = ds.data;

  const [selectedMataKuliah, setSelectedMataKuliah] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const loading = mk.loading || ds.loading;
  const error = mk.error || ds.error;
  const muat = () => {
    mk.muat();
    ds.muat();
  };

  const openAddModal = () => {
    setSelectedMataKuliah(null);
    setModalOpen(true);
  };

  const openEditModal = (id) => {
    setSelectedMataKuliah(mataKuliah.find((m) => m.id === id) ?? null);
    setModalOpen(true);
  };

  const handleSubmit = async (data) => {
    try {
      if (selectedMataKuliah) {
        const setuju = await konfirmasiUpdate(data.nama);
        if (!setuju) return false;

        const diperbarui = await mataKuliahService.update(selectedMataKuliah.id, {
          id: selectedMataKuliah.id,
          ...data,
        });
        setMataKuliah((prev) => prev.map((m) => (m.id === selectedMataKuliah.id ? diperbarui : m)));
        notifSukses(`Data ${data.nama} berhasil diperbarui.`);
      } else {
        const baru = await mataKuliahService.create({ id: data.kode, ...data });
        setMataKuliah((prev) => [...prev, baru]);
        notifSukses(`Mata kuliah ${data.nama} berhasil ditambahkan.`);
      }
      return true;
    } catch (e) {
      notifGagal(
        pesanError(
          e,
          selectedMataKuliah ? "Gagal memperbarui mata kuliah." : "Gagal menambahkan mata kuliah."
        )
      );
      return false;
    }
  };

  const handleDelete = async (id) => {
    const target = mataKuliah.find((m) => m.id === id);
    if (!target) {
      notifGagal("Gagal menghapus: data mata kuliah tidak ditemukan.");
      return;
    }

    const setuju = await konfirmasiHapus(target.nama, "mata kuliah");
    if (!setuju) return;

    try {
      await mataKuliahService.remove(id);
      setMataKuliah((prev) => prev.filter((m) => m.id !== id));
      notifSukses(`Data ${target.nama} berhasil dihapus.`);
    } catch (e) {
      notifGagal(pesanError(e, "Gagal menghapus mata kuliah."));
    }
  };

  const hasilCari = mataKuliah.filter((m) => {
    const kata = keyword.trim().toLowerCase();
    return m.nama.toLowerCase().includes(kata) || m.kode.toLowerCase().includes(kata);
  });

  return (
    <>
      <Card
        title="Daftar mata kuliah"
        subtitle={`${hasilCari.length} dari ${mataKuliah.length} data`}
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
                placeholder="Cari nama atau kode"
                className="w-60 pl-9 pr-3 py-2 text-sm border border-ink-300 rounded-lg bg-white placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-saffron-500/50 focus:border-ink-700"
              />
            </div>
            <Button icon="plus" onClick={openAddModal}>
              Tambah mata kuliah
            </Button>
          </div>
        }
      >
        <DataState loading={loading} error={error} onRetry={muat}>
          <MataKuliahTable
            mataKuliah={hasilCari}
            dosen={dosen}
            openEditModal={openEditModal}
            onDelete={handleDelete}
          />
        </DataState>
      </Card>

      <MataKuliahModal
        isModalOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        selectedMataKuliah={selectedMataKuliah}
        mataKuliah={mataKuliah}
        dosen={dosen}
      />
    </>
  );
}

export default MataKuliah;
