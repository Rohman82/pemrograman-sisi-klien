import { useNavigate } from "react-router-dom";
import Button from "../../components/atoms/Button";
import Avatar from "../../components/atoms/Avatar";
import StatusBadge from "../../components/atoms/StatusBadge";

// Tabel mahasiswa: menerima data dan aksi lewat props
function MahasiswaTable({ mahasiswa, openEditModal, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = (nim) => {
    onDelete(nim);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-ink-50 text-xs font-semibold text-ink-500">
          <tr>
            <th className="px-6 py-3">NIM</th>
            <th className="px-6 py-3">Mahasiswa</th>
            <th className="px-6 py-3">Program studi</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {mahasiswa.map((m) => (
            <tr key={m.nim} className="hover:bg-ink-50/70">
              <td className="px-6 py-3.5 font-semibold text-ink-900 tabular-nums">{m.nim}</td>
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar nama={m.nama} />
                  <div className="min-w-0">
                    <p className="font-medium text-ink-900 truncate">{m.nama}</p>
                    <p className="text-xs text-ink-500 truncate">{m.email || "Email belum diisi"}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3.5 text-ink-700">
                {m.prodi ?? "-"}
                {m.angkatan ? <span className="text-ink-500"> {m.angkatan}</span> : null}
              </td>
              <td className="px-6 py-3.5">
                <StatusBadge aktif={m.status} />
              </td>
              <td className="px-6 py-3.5">
                <div className="flex justify-end gap-1.5">
                  <Button
                    variant="info"
                    size="sm"
                    icon="eye"
                    onClick={() => navigate(`/admin/mahasiswa/${m.nim}`)}
                  >
                    Detail
                  </Button>
                  <Button
                    variant="warning"
                    size="sm"
                    icon="edit"
                    onClick={() => openEditModal(m.nim)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    icon="trash"
                    onClick={() => handleDelete(m.nim)}
                  >
                    Hapus
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {mahasiswa.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-ink-500">
                Tidak ada data yang cocok. Ubah kata kunci atau tambahkan mahasiswa baru.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MahasiswaTable;
