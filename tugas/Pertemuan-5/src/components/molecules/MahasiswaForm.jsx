import Label from "../atoms/Label";
import Input from "../atoms/Input";
import Select from "../atoms/Select";
import Button from "../atoms/Button";

function FieldError({ message }) {
  return message ? <p className="text-xs text-red-600 mt-1">{message}</p> : null;
}

// Form untuk tambah dan edit mahasiswa (dipakai di dalam Modal).
// Semua data dan handler dikirim dari halaman lewat props.
function MahasiswaForm({ values, errors, isEdit, onChange, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <Label htmlFor="nim">NIM</Label>
        <Input
          id="nim"
          value={values.nim}
          onChange={onChange}
          placeholder="Contoh: 20211006"
          readOnly={isEdit}
        />
        <FieldError message={errors.nim} />
      </div>

      <div>
        <Label htmlFor="nama">Nama</Label>
        <Input
          id="nama"
          value={values.nama}
          onChange={onChange}
          placeholder="Masukkan nama lengkap"
        />
        <FieldError message={errors.nama} />
      </div>

      <div>
        <Label htmlFor="status">Status</Label>
        <Select id="status" value={String(values.status)} onChange={onChange}>
          <option value="true">Aktif</option>
          <option value="false">Tidak aktif</option>
        </Select>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit">Simpan</Button>
      </div>
    </form>
  );
}

export default MahasiswaForm;
