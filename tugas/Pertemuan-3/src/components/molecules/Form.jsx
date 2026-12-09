import { useState } from "react";
import Label from "../atoms/Label";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

// Form generik: dibuat dari daftar field (Label + Input) dan tombol submit.
function Form({
  fields,
  initialValues = {},
  onSubmit,
  submitText = "Simpan",
  submitSize = "md",
  onCancel,
  cancelText = "Batal",
  children,
}) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.id, initialValues[f.id] ?? ""]))
  );

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((f) => (
        <div key={f.id}>
          <Label htmlFor={f.id}>{f.label}</Label>
          <Input
            id={f.id}
            type={f.type}
            placeholder={f.placeholder}
            value={values[f.id]}
            onChange={handleChange}
            required
          />
        </div>
      ))}

      {children}

      <div className={onCancel ? "flex justify-end gap-2 pt-2" : ""}>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            {cancelText}
          </Button>
        )}
        <Button type="submit" size={submitSize}>
          {submitText}
        </Button>
      </div>
    </form>
  );
}

export default Form;
