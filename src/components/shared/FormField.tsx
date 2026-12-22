import { useId, useState, type FormEvent } from "react";

type FieldElement = HTMLInputElement | HTMLTextAreaElement;

interface FormFieldProps {
  /** Nome del campo inviato. */
  name: string;
  label: string;
  type?: "text" | "email";
  /** Area di testo che cresce con il contenuto. */
  multiline?: boolean;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  placeholder?: string;
  autoComplete?: string;
}

/** Campo di testo come nell'app: etichetta sopra, errore sotto (al posto dei fumetti del browser). */
export function FormField({
  label,
  type = "text",
  multiline = false,
  required,
  ...inputProps
}: FormFieldProps) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  function handleInvalid(event: FormEvent<FieldElement>) {
    event.preventDefault();
    const field = event.currentTarget;
    setError(messageFor(field));
    if (field.form?.querySelector("input:invalid, textarea:invalid") === field) field.focus();
  }

  const shared = {
    ...inputProps,
    id,
    required,
    className: "field-input",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    onInvalid: handleInvalid,
    onInput: () => setError(null),
  };

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {required ? null : " (facoltativo)"}
      </label>
      {multiline ? <textarea {...shared} rows={4} /> : <input {...shared} type={type} />}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function messageFor({ validity, minLength }: FieldElement): string {
  if (validity.valueMissing) return "Compila questo campo.";
  if (validity.typeMismatch) return "Controlla l'indirizzo email.";
  if (validity.tooShort) return `Scrivi almeno ${minLength} caratteri.`;
  return "Controlla questo campo.";
}
