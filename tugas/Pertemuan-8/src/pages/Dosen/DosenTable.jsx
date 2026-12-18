import Button from "../../components/atoms/Button";
import Avatar from "../../components/atoms/Avatar";

function DosenTable({ dosen, openEditModal, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-ink-50 text-xs font-semibold text-ink-500">
          <tr>
            <th className="px-6 py-3">NIDN</th>
            <th className="px-6 py-3">Dosen</th>
            <th className="px-6 py-3">Bidang keahlian</th>
            <th className="px-6 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {dosen.map((d) => (
            <tr key={d.id} className="hover:bg-ink-50/70">
              <td className="px-6 py-3.5 font-semibold text-ink-900 tabular-nums">{d.nidn}</td>
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar nama={d.nama} />
                  <div className="min-w-0">
                    <p className="font-medium text-ink-900 truncate">{d.nama}</p>
                    <p className="text-xs text-ink-500 truncate">{d.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-3.5 text-ink-700">{d.keahlian}</td>
              <td className="px-6 py-3.5">
                <div className="flex justify-end gap-1.5">
                  <Button variant="warning" size="sm" icon="edit" onClick={() => openEditModal(d.id)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" icon="trash" onClick={() => onDelete(d.id)}>
                    Hapus
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {dosen.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-10 text-center text-ink-500">
                Tidak ada data yang cocok. Ubah kata kunci atau tambahkan dosen baru.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DosenTable;
