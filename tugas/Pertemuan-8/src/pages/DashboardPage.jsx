import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/molecules/Card";
import DataState from "../components/molecules/DataState";
import Button from "../components/atoms/Button";
import Avatar from "../components/atoms/Avatar";
import StatusBadge from "../components/atoms/StatusBadge";
import { mahasiswaService } from "../services/mahasiswaService";
import { dosenService } from "../services/dosenService";
import { mataKuliahService } from "../services/mataKuliahService";
import { pesanError } from "../services/api";

function DashboardPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") ?? "null");

  const [ringkasan, setRingkasan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ambil tiga data sekaligus lewat Axios (Promise.all)
  const muat = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [mahasiswa, dosen, mataKuliah] = await Promise.all([
        mahasiswaService.getAll(),
        dosenService.getAll(),
        mataKuliahService.getAll(),
      ]);
      setRingkasan({ mahasiswa, jumlahDosen: dosen.length, jumlahMataKuliah: mataKuliah.length });
    } catch (e) {
      setError(pesanError(e, "Gagal memuat ringkasan."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  const data = ringkasan?.mahasiswa ?? [];
  const total = data.length;
  const aktif = data.filter((m) => m.status).length;
  const tidakAktif = total - aktif;
  const persenAktif = total ? Math.round((aktif / total) * 100) : 0;
  const terbaru = [...data].slice(-4).reverse();

  return (
    <DataState loading={loading} error={error} onRetry={muat}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card
          title={`Halo, ${user?.nama ?? "Admin"}`}
          subtitle="Ringkasan data kampus saat ini"
          className="lg:col-span-2"
        >
          <div className="flex flex-wrap items-end gap-x-12 gap-y-4">
            <div>
              <p className="font-display text-5xl font-semibold text-ink-900 tabular-nums">
                {total}
              </p>
              <p className="text-sm text-ink-500">mahasiswa terdaftar</p>
            </div>
            <dl className="flex gap-8 text-sm pb-1">
              <div>
                <dt className="text-ink-500">Aktif</dt>
                <dd className="text-lg font-semibold text-leaf-600 tabular-nums">{aktif}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Tidak aktif</dt>
                <dd className="text-lg font-semibold text-ink-700 tabular-nums">{tidakAktif}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Dosen</dt>
                <dd className="text-lg font-semibold text-ink-700 tabular-nums">
                  {ringkasan?.jumlahDosen}
                </dd>
              </div>
              <div>
                <dt className="text-ink-500">Mata kuliah</dt>
                <dd className="text-lg font-semibold text-ink-700 tabular-nums">
                  {ringkasan?.jumlahMataKuliah}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 h-3 rounded-full bg-ink-100 overflow-hidden">
            <div
              className="h-full bg-leaf-600 rounded-full"
              style={{ width: `${persenAktif}%` }}
            />
          </div>
          <p className="text-xs text-ink-500 mt-2">{persenAktif}% mahasiswa berstatus aktif</p>

          <div className="mt-6">
            <Button icon="users" onClick={() => navigate("/admin/mahasiswa")}>
              Kelola mahasiswa
            </Button>
          </div>
        </Card>

        <Card title="Terakhir ditambahkan" flush>
          {terbaru.length === 0 ? (
            <p className="p-6 text-sm text-ink-500">
              Belum ada data. Tambahkan mahasiswa dari menu Mahasiswa.
            </p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {terbaru.map((m) => (
                <li key={m.nim} className="flex items-center gap-3 px-6 py-3">
                  <Avatar nama={m.nama} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink-900 truncate">{m.nama}</p>
                    <p className="text-xs text-ink-500 tabular-nums">{m.nim}</p>
                  </div>
                  <StatusBadge aktif={m.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </DataState>
  );
}

export default DashboardPage;
