import { useState } from "react";
import Label from "../atoms/Label";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

// Form generik: dibuat dari daftar field (Label + Input) dan tombol submit.
// Kalau prop validate diberikan, validasi dijalankan sebelum onSubmit.
function Form({
  fields,
  initialValues = {},
  onSubmit,
  validate,
  submitText = "Simpan",
  submitSize = "md",
  onCancel,
  cancelText = "Batal",
  children,
}) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.id, initialValues[f.id] ?? ""]))
  );
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate) {
      const err = validate(values);
      if (Object.keys(err).length > 0) {
        setErrors(err);
        return;
      }
    }

    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate={Boolean(validate)} className="space-y-4">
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
            invalid={Boolean(errors[f.id])}
          />
          {errors[f.id] && <p className="text-xs text-brick-600 mt-1">{errors[f.id]}</p>}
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
