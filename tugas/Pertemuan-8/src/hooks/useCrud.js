import { useState, useEffect, useCallback } from "react";
import { pesanError } from "../services/api";

// Mengambil daftar data dari API (GET) beserta status loading dan error
export function useCrud(service) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const muat = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setData(await service.getAll());
    } catch (e) {
      setError(pesanError(e, "Gagal memuat data."));
    } finally {
      setLoading(false);
    }
  }, [service]);

  useEffect(() => {
    muat();
  }, [muat]);

  return { data, setData, loading, error, muat };
}
