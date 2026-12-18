import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "../../components/molecules/Card";
import DataState from "../../components/molecules/DataState";
import Button from "../../components/atoms/Button";
import Avatar from "../../components/atoms/Avatar";
import StatusBadge from "../../components/atoms/StatusBadge";
import { mahasiswaService } from "../../services/mahasiswaService";
import { pesanError } from "../../services/api";

// Garis barcode dekoratif pada kartu mahasiswa
const barcode = {
  backgroundImage:
    "repeating-linear-gradient(90deg, #12203b 0 2px, transparent 2px 5px, #12203b 5px 6px, transparent 6px 8px, #12203b 8px 11px, transparent 11px 13px)",
};

function MahasiswaDetail() {
  const { nim } = useParams(); // nilai :nim dari URL
  const navigate = useNavigate();

  const [mhs, setMhs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ambil satu mahasiswa dari API: GET /mahasiswa/:nim
  useEffect(() => {
    let batal = false;

    async function muat() {
      setLoading(true);
      setError("");
      try {
        const data = await mahasiswaService.getById(nim);
        if (!batal) setMhs(data);
      } catch (e) {
        if (batal) return;
        if (e.response?.status === 404) setMhs(null);
        else setError(pesanError(e, "Gagal memuat detail mahasiswa."));
      } finally {
        if (!batal) setLoading(false);
      }
    }

    muat();
    return () => {
      batal = true;
    };
  }, [nim]);

  const kembali = (
    <Button variant="secondary" icon="arrowLeft" onClick={() => navigate("/admin/mahasiswa")}>
      Kembali
    </Button>
  );

  if (!loading && !error && !mhs) {
    return (
      <Card title="Mahasiswa tidak ditemukan" action={kembali}>
        <p className="text-sm text-ink-500">
          Tidak ada mahasiswa dengan NIM {nim}. Periksa kembali NIM pada alamat halaman, atau
          pilih mahasiswa dari daftar.
        </p>
      </Card>
    );
  }

  return (
    <DataState loading={loading} error={error} onRetry={() => navigate(0)}>
      {mhs && (
        <div className="grid gap-6 lg:grid-cols-3 items-start">
          {/* Kartu mahasiswa */}
          <article className="rounded-xl overflow-hidden bg-ink-900 text-white lg:col-span-1">
            <div className="px-6 pt-5 flex items-center justify-between text-xs text-ink-300">
              <span>Kartu mahasiswa</span>
              <span className="w-10 h-1.5 rounded-full bg-saffron-500" />
            </div>

            <div className="px-6 pt-6 flex items-center gap-4">
              <Avatar nama={mhs.nama} size="lg" />
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold leading-snug">{mhs.nama}</p>
                <p className="text-sm text-ink-300">{mhs.prodi ?? "Program studi belum diisi"}</p>
              </div>
            </div>

            <div className="px-6 pt-6 pb-6">
              <p className="text-xs text-ink-300">NIM</p>
              <p className="font-display text-3xl font-semibold tracking-wide tabular-nums">
                {mhs.nim}
              </p>
            </div>

            <div className="bg-white px-6 py-4 flex items-center justify-between gap-4">
              <div className="h-8 w-32 rounded-sm" style={barcode} />
              <StatusBadge aktif={mhs.status} />
            </div>
          </article>

          <Card title="Informasi mahasiswa" action={kembali} className="lg:col-span-2">
            <dl className="text-sm">
              {[
                { label: "Nama lengkap", value: mhs.nama },
                { label: "Email", value: mhs.email || "-" },
                { label: "Program studi", value: mhs.prodi ?? "-" },
                { label: "Angkatan", value: mhs.angkatan || "-" },
              ].map((r) => (
                <div key={r.label} className="flex border-b border-ink-100 py-3 last:border-b-0">
                  <dt className="w-44 shrink-0 font-medium text-ink-500">{r.label}</dt>
                  <dd className="text-ink-900">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      )}
    </DataState>
  );
}

export default MahasiswaDetail;
