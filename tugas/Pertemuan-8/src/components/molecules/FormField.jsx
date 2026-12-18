import Label from "../atoms/Label";

// Satu baris isian form: label, kontrol (Input/Select), dan pesan error
function FormField({ id, label, error, children }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-xs text-brick-600 mt-1">{error}</p>}
    </div>
  );
}

export default FormField;
