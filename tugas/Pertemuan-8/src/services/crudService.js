import api from "./api";

// Membuat fungsi CRUD (GET, POST, PUT, DELETE) untuk satu resource API
export function buatService(resource) {
  const alamat = (id) => `/${resource}/${encodeURIComponent(id)}`;

  return {
    getAll: async () => (await api.get(`/${resource}`)).data,
    getById: async (id) => (await api.get(alamat(id))).data,
    create: async (data) => (await api.post(`/${resource}`, data)).data,
    update: async (id, data) => (await api.put(alamat(id), data)).data,
    remove: async (id) => (await api.delete(alamat(id))).data,
  };
}
