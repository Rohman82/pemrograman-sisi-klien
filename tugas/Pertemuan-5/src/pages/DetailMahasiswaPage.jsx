import { useParams, useNavigate } from "react-router-dom";
import Card from "../components/molecules/Card";
import Button from "../components/atoms/Button";
import { bacaMahasiswa } from "../utils/mahasiswaStorage";

function DetailMahasiswaPage() {
  const { nim } = useParams(); // nilai :nim dari URL
  const navigate = useNavigate();

  const mhs = bacaMahasiswa().find((m) => m.nim === nim);

  const kembali = (
    <Button variant="secondary" onClick={() => navigate("/admin/mahasiswa")}>
      Kembali
    </Button>
  );

  if (!mhs) {
    return (
      <Card title="Detail Mahasiswa" action={kembali} className="rounded-lg shadow">
        <p className="text-sm text-gray-600">
          Mahasiswa dengan NIM {nim} tidak ditemukan.
        </p>
      </Card>
    );
  }

  const rows = [
    { label: "NIM", value: mhs.nim },
    { label: "Nama", value: mhs.nama },
    { label: "Status", value: mhs.status ? "Aktif" : "Tidak aktif" },
    { label: "Program Studi", value: mhs.prodi ?? "-" },
    { label: "Angkatan", value: mhs.angkatan ?? "-" },
    { label: "Email", value: mhs.email ?? "-" },
  ];

  return (
    <Card title="Detail Mahasiswa" action={kembali} className="rounded-lg shadow">
      <dl className="text-sm">
        {rows.map((r) => (
          <div key={r.label} className="flex border-b border-gray-200 py-3">
            <dt className="w-48 font-semibold text-gray-700">{r.label}</dt>
            <dd className="text-gray-800">{r.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

export default DetailMahasiswaPage;
