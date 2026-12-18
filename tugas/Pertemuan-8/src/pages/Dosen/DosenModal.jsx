import { useState, useEffect } from "react";
import Modal from "../../components/molecules/Modal";
import FormField from "../../components/molecules/FormField";
import Input from "../../components/atoms/Input";
import Select from "../../components/atoms/Select";
import Button from "../../components/atoms/Button";
import { notifGagal } from "../../helpers/toast";

const keahlianList = [
  "Pemrograman Web",
  "Basis Data",
  "Jaringan Komputer",
  "Kecerdasan Buatan",
  "Rekayasa Perangkat Lunak",
];

const formKosong = { nidn: "", nama: "", email: "", keahlian: keahlianList[0] };

function DosenModal({ isModalOpen, onClose, onSubmit, selectedDosen, dosen }) {
  const [form, setForm] = useState(formKosong);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(selectedDosen ? { ...formKosong, ...selectedDosen } : formKosong);
    setErrors({});
  }, [selectedDosen, isModalOpen]);

  if (!isModalOpen) return null;

  const isEdit = Boolean(selectedDosen);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validasi: wajib diisi, NIDN unik, format email
  const validate = () => {
    const err = {};
    const nidn = form.nidn.trim();

    if (!nidn) {
      err.nidn = "NIDN wajib diisi.";
    } else if (dosen.some((d) => d.nidn === nidn && d.nidn !== selectedDosen?.nidn)) {
      err.nidn = "NIDN sudah terdaftar.";
    }

    if (!form.nama.trim()) err.nama = "Nama wajib diisi.";

    if (!form.email.trim()) {
      err.email = "Email wajib diisi.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      err.email = "Format email tidak valid.";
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

    const diproses = await onSubmit({
      nidn: form.nidn.trim(),
      nama: form.nama.trim(),
      email: form.email.trim(),
      keahlian: form.keahlian,
    });
    if (diproses !== false) onClose();
  };

  return (
    <Modal
      open={isModalOpen}
      title={isEdit ? "Edit dosen" : "Tambah dosen"}
      subtitle={isEdit ? "Ubah data lalu simpan perubahan." : "Isi data dosen baru."}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField id="nidn" label="NIDN" error={errors.nidn}>
          <Input
            id="nidn"
            value={form.nidn}
            onChange={handleChange}
            placeholder="Contoh: 0601018801"
            readOnly={isEdit}
            invalid={Boolean(errors.nidn)}
          />
        </FormField>

        <FormField id="nama" label="Nama" error={errors.nama}>
          <Input
            id="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Nama lengkap dengan gelar"
            invalid={Boolean(errors.nama)}
          />
        </FormField>

        <FormField id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="nama@mail.com"
            invalid={Boolean(errors.email)}
          />
        </FormField>

        <FormField id="keahlian" label="Bidang keahlian">
          <Select id="keahlian" value={form.keahlian} onChange={handleChange}>
            {keahlianList.map((k) => (
              <option key={k} value={k}>
                {k}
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

export default DosenModal;
