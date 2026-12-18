import { useState, useEffect } from "react";
import Modal from "../../components/molecules/Modal";
import FormField from "../../components/molecules/FormField";
import Input from "../../components/atoms/Input";
import Select from "../../components/atoms/Select";
import Button from "../../components/atoms/Button";
import { notifGagal } from "../../helpers/toast";

const sksList = [1, 2, 3, 4, 5, 6];
const semesterList = [1, 2, 3, 4, 5, 6, 7, 8];

const formKosong = { kode: "", nama: "", sks: 3, semester: 1, dosenId: "" };

function MataKuliahModal({ isModalOpen, onClose, onSubmit, selectedMataKuliah, mataKuliah, dosen }) {
  const [form, setForm] = useState(formKosong);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(selectedMataKuliah ? { ...formKosong, ...selectedMataKuliah } : formKosong);
    setErrors({});
  }, [selectedMataKuliah, isModalOpen]);

  if (!isModalOpen) return null;

  const isEdit = Boolean(selectedMataKuliah);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const angka = name === "sks" || name === "semester";
    setForm((prev) => ({ ...prev, [name]: angka ? Number(value) : value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validasi: wajib diisi, kode unik, dosen pengampu harus dipilih
  const validate = () => {
    const err = {};
    const kode = form.kode.trim();

    if (!kode) {
      err.kode = "Kode wajib diisi.";
    } else if (mataKuliah.some((m) => m.kode === kode && m.kode !== selectedMataKuliah?.kode)) {
      err.kode = "Kode sudah terdaftar.";
    }

    if (!form.nama.trim()) err.nama = "Nama mata kuliah wajib diisi.";
    if (!form.dosenId) err.dosenId = "Dosen pengampu wajib dipilih.";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      notifGagal("Data belum valid. Periksa isian yang bertanda merah.");
      return;
    }

    const diproses = await onSubmit({
      kode: form.kode.trim(),
      nama: form.nama.trim(),
      sks: form.sks,
      semester: form.semester,
      dosenId: form.dosenId,
    });
    if (diproses !== false) onClose();
  };

  return (
    <Modal
      open={isModalOpen}
      title={isEdit ? "Edit mata kuliah" : "Tambah mata kuliah"}
      subtitle={isEdit ? "Ubah data lalu simpan perubahan." : "Isi data mata kuliah baru."}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField id="kode" label="Kode" error={errors.kode}>
          <Input
            id="kode"
            value={form.kode}
            onChange={handleChange}
            placeholder="Contoh: TIF503"
            readOnly={isEdit}
            invalid={Boolean(errors.kode)}
          />
        </FormField>

        <FormField id="nama" label="Nama mata kuliah" error={errors.nama}>
          <Input
            id="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama mata kuliah"
            invalid={Boolean(errors.nama)}
          />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField id="sks" label="SKS">
            <Select id="sks" value={form.sks} onChange={handleChange}>
              {sksList.map((s) => (
                <option key={s} value={s}>
                  {s} SKS
                </option>
              ))}
            </Select>
          </FormField>
          <FormField id="semester" label="Semester">
            <Select id="semester" value={form.semester} onChange={handleChange}>
              {semesterList.map((s) => (
                <option key={s} value={s}>
                  Semester {s}
                </option>
              ))}
            </Select>
          </FormField>
        </div>

        <FormField id="dosenId" label="Dosen pengampu" error={errors.dosenId}>
          <Select id="dosenId" value={form.dosenId} onChange={handleChange}>
            <option value="">Pilih dosen</option>
            {dosen.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nama}
              </option>
            ))}
          </Select>
        </FormField>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit">{isEdit ? "Simpan perubahan" : "Simpan"}</Button>
        </div>
      </form>
    </Modal>
  );
}

export default MataKuliahModal;
