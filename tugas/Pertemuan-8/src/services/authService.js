import api from "./api";

// Login: cari user dengan email dan password yang cocok
export async function login(email, password) {
  const { data } = await api.get("/users", { params: { email, password } });
  return data[0] ?? null;
}

// Cek apakah email sudah dipakai user lain
export async function emailTerdaftar(email) {
  const { data } = await api.get("/users", { params: { email } });
  return data.length > 0;
}

// Registrasi user baru
export async function register({ nama, email, password }) {
  const { data } = await api.post("/users", { nama, email, password });
  return data;
}
