import { useState, useEffect } from "react";
import Modal from "../../components/molecules/Modal";
import Label from "../../components/atoms/Label";
import Input from "../../components/atoms/Input";
import Select from "../../components/atoms/Select";
import Button from "../../components/atoms/Button";
import { notifGagal } from "../../helpers/toast";

const prodiList = ["Teknik Informatika", "Sistem Informasi", "Desain Komunikasi Visual"];

const formKosong = {
  nim: "",
  nama: "",
  email: "",
  prodi: prodiList[0],
  angkatan: "",
  status: true,
};

function FieldError({ message }) {
  return message ? <p className="text-xs text-brick-600 mt-1">{message}</p> : null;
}

// Modal tambah/edit mahasiswa beserta logika form dan validasinya
function MahasiswaModal({ isModalOpen, onClose, onSubmit, selectedMahasiswa, mahasiswa }) {
  const [form, setForm] = useState(formKosong);
  const [errors, setErrors] = useState({});

  // Edit: isi form dengan data terpilih. Tambah: kosongkan semua isian.
  useEffect(() => {
    if (selectedMahasiswa) {
      setForm({ ...formKosong, ...selectedMahasiswa });
    } else {
      setForm(formKosong);
    }
    setErrors({});
  }, [selectedMahasiswa, isModalOpen]);

  // Modal tidak ditampilkan kalau isModalOpen false
  if (!isModalOpen) return null;

  const isEdit = Boolean(selectedMahasiswa);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "status" ? value === "true" : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Form validasi: wajib diisi, NIM unik, format email, angkatan 4 digit
  const validate = () => {
    const err = {};
    const nim = form.nim.trim();

    if (!nim) {
      err.nim = "NIM wajib diisi.";
    } else if (mahasiswa.some((m) => m.nim === nim && m.nim !== selectedMahasiswa?.nim)) {
      err.nim = "NIM sudah terdaftar.";
    }

    if (!form.nama.trim()) {
      err.nama = "Nama wajib diisi.";
    }

    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      err.email = "Format email tidak valid.";
    }

    if (form.angkatan.trim() && !/^\d{4}$/.test(form.angkatan.trim())) {
      err.angkatan = "Angkatan harus 4 digit, contoh 2024.";
    }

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

    const data = {
      nim: form.nim.trim(),
      nama: form.nama.trim(),
      email: form.email.trim(),
      prodi: form.prodi,
      angkatan: form.angkatan.trim(),
      status: form.status,
    };

    // Modal hanya ditutup kalau data diproses (tidak dibatalkan di konfirmasi)
    const diproses = await onSubmit(data);
    if (diproses !== false) onClose();
  };

  return (
    <Modal
      open={isModalOpen}
      title={isEdit ? "Edit mahasiswa" : "Tambah mahasiswa"}
      subtitle={isEdit ? "Ubah data lalu simpan perubahan." : "Isi data mahasiswa baru."}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Label htmlFor="nim">NIM</Label>
          <Input
            id="nim"
            value={form.nim}
            onChange={handleChange}
            placeholder="Contoh: A11202415968"
            readOnly={isEdit}
            invalid={Boolean(errors.nim)}
          />
          <FieldError message={errors.nim} />
        </div>

        <div>
          <Label htmlFor="nama">Nama</Label>
          <Input
            id="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            invalid={Boolean(errors.nama)}
          />
          <FieldError message={errors.nama} />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="nama@mail.com"
            invalid={Boolean(errors.email)}
          />
          <FieldError message={errors.email} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="prodi">Program studi</Label>
            <Select id="prodi" value={form.prodi} onChange={handleChange}>
              {prodiList.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="angkatan">Angkatan</Label>
            <Input
              id="angkatan"
              value={form.angkatan}
              onChange={handleChange}
              placeholder="2024"
              invalid={Boolean(errors.angkatan)}
            />
            <FieldError message={errors.angkatan} />
          </div>
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          <Select id="status" value={String(form.status)} onChange={handleChange}>
            <option value="true">Aktif</option>
            <option value="false">Tidak aktif</option>
          </Select>
        </div>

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

export default MahasiswaModal;
