import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/molecules/Card";
import Modal from "../components/molecules/Modal";
import Form from "../components/molecules/Form";
import Button from "../components/atoms/Button";
import { useMahasiswa } from "../hooks/useMahasiswa";

const fields = [
  { id: "nim", label: "NIM", type: "text" },
  { id: "nama", label: "Nama", type: "text" },
];

function MahasiswaPage() {
  const navigate = useNavigate();
  const [data, setData] = useMahasiswa();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null); // data yang sedang diedit

  const bukaTambah = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const bukaEdit = (mhs) => {
    setEditing(mhs);
    setModalOpen(true);
  };

  const tutupModal = () => setModalOpen(false);

  const simpan = (values) => {
    if (editing) {
      setData((prev) =>
        prev.map((m) => (m.nim === editing.nim ? { ...m, ...values } : m))
      );
    } else {
      if (data.some((m) => m.nim === values.nim)) {
        alert("NIM sudah terdaftar.");
        return;
      }
      setData((prev) => [...prev, values]);
    }
    tutupModal();
  };

  const hapus = (nim) => {
    setData((prev) => prev.filter((m) => m.nim !== nim));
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
                <th className="px-4 py-2 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((m, i) => (
                <tr
                  key={m.nim}
                  className={`border-b border-gray-200 ${i % 2 === 1 ? "bg-gray-50" : ""}`}
                >
                  <td className="px-4 py-3">{m.nim}</td>
                  <td className="px-4 py-3">{m.nama}</td>
                  <td className="px-4 py-3 text-center space-x-1">
                    {/* Buka detail lewat router parameter */}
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
                    <Button variant="danger" size="sm" onClick={() => hapus(m.nim)}>
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-center text-gray-500">
                    Belum ada data mahasiswa.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={modalOpen}
        title={editing ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
        onClose={tutupModal}
      >
        <Form
          fields={fields}
          initialValues={editing ?? {}}
          onSubmit={simpan}
          onCancel={tutupModal}
        />
      </Modal>
    </>
  );
}

export default MahasiswaPage;
