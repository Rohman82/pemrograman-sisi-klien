import { toast } from "react-toastify";

// Notifikasi berhasil
export const notifSukses = (pesan) => toast.success(pesan);

// Notifikasi gagal
export const notifGagal = (pesan) => toast.error(pesan);

// Notifikasi informasi biasa
export const notifInfo = (pesan) => toast.info(pesan);
