import axios from "axios";

// Instance Axios bersama. Alamat API bisa diganti lewat file .env (VITE_API_URL).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3001",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

// Mengubah error Axios menjadi pesan yang mudah dibaca pengguna
export function pesanError(error, cadangan = "Terjadi kesalahan.") {
  if (!error.response) {
    return "Server API tidak bisa dihubungi. Jalankan dulu dengan: npm run api";
  }
  return `${cadangan} (kode ${error.response.status})`;
}

export default api;
