import Button from "../../components/atoms/Button";

function MataKuliahTable({ mataKuliah, dosen, openEditModal, onDelete }) {
  // Cari nama dosen pengampu dari id
  const namaDosen = (id) => dosen.find((d) => d.id === id)?.nama ?? "-";

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-ink-50 text-xs font-semibold text-ink-500">
          <tr>
            <th className="px-6 py-3">Kode</th>
            <th className="px-6 py-3">Mata kuliah</th>
            <th className="px-6 py-3">SKS</th>
            <th className="px-6 py-3">Semester</th>
            <th className="px-6 py-3">Dosen pengampu</th>
            <th className="px-6 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {mataKuliah.map((m) => (
            <tr key={m.id} className="hover:bg-ink-50/70">
              <td className="px-6 py-3.5 font-semibold text-ink-900 tabular-nums">{m.kode}</td>
              <td className="px-6 py-3.5 font-medium text-ink-900">{m.nama}</td>
              <td className="px-6 py-3.5 text-ink-700 tabular-nums">{m.sks}</td>
              <td className="px-6 py-3.5 text-ink-700 tabular-nums">{m.semester}</td>
              <td className="px-6 py-3.5 text-ink-700">{namaDosen(m.dosenId)}</td>
              <td className="px-6 py-3.5">
                <div className="flex justify-end gap-1.5">
                  <Button variant="warning" size="sm" icon="edit" onClick={() => openEditModal(m.id)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" icon="trash" onClick={() => onDelete(m.id)}>
                    Hapus
                  </Button>
                </div>
              </td>
            </tr>
          ))}
          {mataKuliah.length === 0 && (
            <tr>
              <td colSpan={6} className="px-6 py-10 text-center text-ink-500">
                Tidak ada data yang cocok. Ubah kata kunci atau tambahkan mata kuliah baru.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MataKuliahTable;
