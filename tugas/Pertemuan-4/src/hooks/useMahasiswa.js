import { useState, useEffect } from "react";
import dataAwal from "../data/mahasiswa.json";

const KEY = "mahasiswa";

// Data diambil dari localStorage, kalau belum ada pakai data JSON dummy
function bacaData() {
  try {
    const tersimpan = localStorage.getItem(KEY);
    if (tersimpan) return JSON.parse(tersimpan);
  } catch {
    // abaikan, pakai data awal
  }
  return dataAwal;
}

// Dipakai bersama oleh halaman daftar dan halaman detail mahasiswa
export function useMahasiswa() {
  const [data, setData] = useState(bacaData);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  return [data, setData];
}
