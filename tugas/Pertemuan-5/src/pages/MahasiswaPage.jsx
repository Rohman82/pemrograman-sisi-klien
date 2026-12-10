import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/molecules/Card";
import Modal from "../components/molecules/Modal";
import MahasiswaForm from "../components/molecules/MahasiswaForm";
import Button from "../components/atoms/Button";
import { bacaMahasiswa, simpanMahasiswa } from "../utils/mahasiswaStorage";

const formKosong = { nim: "", nama: "", status: true };

function MahasiswaPage() {
  const navigate = useNavigate();

  // State data mahasiswa (array of object: nim, nama, status true/false)
  const [mahasiswa, setMahasiswa] = useState(bacaMahasiswa);
  // State untuk menampilkan dan menyembunyikan modal tambah/edit
  const [isModalOpen, setModalOpen] = useState(false);
  // State isi form, NIM yang sedang diedit (null = mode tambah), dan pesan error
  const [formData, setFormData] = useState(formKosong);
  const [editNim, setEditNim] = useState(null);
  const [errors, setErrors] = useState({});

  // Simpan ke localStorage supaya halaman Detail menampilkan data yang sama
  useEffect(() => {
    simpanMahasiswa(mahasiswa);
  }, [mahasiswa]);

  const bukaTambah = () => {
    setEditNim(null);
    setFormData(formKosong);
    setErrors({});
    setModalOpen(true);
  };

  const bukaEdit = (mhs) => {
    setEditNim(mhs.nim);
    setFormData({ nim: mhs.nim, nama: mhs.nama, status: mhs.status });
    setErrors({});
    setModalOpen(true);
  };

  const tutupModal = () => setModalOpen(false);

  // Event handling: menangkap perubahan input dan menyimpannya ke state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "status" ? value === "true" : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Form validation: data kurang terisi dan NIM harus unik
  const validate = () => {
    const err = {};
    const nim = formData.nim.trim();

    if (!nim) {
      err.nim = "NIM wajib diisi.";
    } else if (mahasiswa.some((m) => m.nim === nim && m.nim !== editNim)) {
      err.nim = "NIM sudah terdaftar.";
    }

    if (!formData.nama.trim()) {
      err.nama = "Nama wajib diisi.";
    }

    return err;
  };

  // Event handling: memperbarui data ke state (tambah atau update)
  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    const dataBaru = {
      nim: formData.nim.trim(),
      nama: formData.nama.trim(),
      status: formData.status,
    };

    if (editNim) {
      // Konfirmasi sebelum update
      if (!window.confirm(`Yakin ingin mengubah data ${dataBaru.nama}?`)) return;
      setMahasiswa((prev) =>
        prev.map((m) => (m.nim === editNim ? { ...m, ...dataBaru } : m))
      );
    } else {
      setMahasiswa((prev) => [...prev, dataBaru]);
    }

    tutupModal();
  };

  const handleDelete = (mhs) => {
    // Konfirmasi sebelum delete
    if (!window.confirm(`Yakin ingin menghapus ${mhs.nama} (NIM ${mhs.nim})?`)) return;
    setMahasiswa((prev) => prev.filter((m) => m.nim !== mhs.nim));
  };

  return (
    <>
      <Card
        title="Daftar Mahasiswa"
        action={<Button onClick={bukaTambah}>+ Tambah Mahasiswa</Button>}
        className="rounded-lg shadow"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2 font-semibold">NIM</th>
                <th className="px-4 py-2 font-semibold">Nama</th>
                <th className="px-4 py-2 font-semibold">Status</th>
                <th className="px-4 py-2 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {mahasiswa.map((m, i) => (
                <tr
                  key={m.nim}
                  className={`border-b border-gray-200 ${i % 2 === 1 ? "bg-gray-50" : ""}`}
                >
                  <td className="px-4 py-3">{m.nim}</td>
                  <td className="px-4 py-3">{m.nama}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        m.status
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {m.status ? "Aktif" : "Tidak aktif"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center space-x-1">
                    <Button
                      variant="info"
                      size="sm"
                      onClick={() => navigate(`/admin/mahasiswa/${m.nim}`)}
                    >
                      Detail
                    </Button>
                    <Button variant="warning" size="sm" onClick={() => bukaEdit(m)}>
                      Edit
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(m)}>
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))}
              {mahasiswa.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                    Belum ada data mahasiswa.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={isModalOpen}
        title={editNim ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
        onClose={tutupModal}
      >
        <MahasiswaForm
          values={formData}
          errors={errors}
          isEdit={Boolean(editNim)}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={tutupModal}
        />
      </Modal>
    </>
  );
}

export default MahasiswaPage;
