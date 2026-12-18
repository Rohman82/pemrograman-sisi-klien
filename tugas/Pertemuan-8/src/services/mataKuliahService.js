import api from "./api";
import { buatService } from "./crudService";

export const mataKuliahService = {
  ...buatService("matakuliah"),

  // Mata kuliah yang diampu satu dosen (query string ?dosenId=...)
  getByDosen: async (dosenId) =>
    (await api.get("/matakuliah", { params: { dosenId } })).data,
};
