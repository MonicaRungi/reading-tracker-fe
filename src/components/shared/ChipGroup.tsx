interface ChipGroupProps {
  /** Nome del campo inviato. */
  name: string;
  label: string;
  options: readonly { value: string; label: string }[];
}

/** Chip a scelta singola come nell'app; sotto sono radio veri (tastiera e screen reader). */
export function ChipGroup({ name, label, options }: ChipGroupProps) {
  return (
    <fieldset className="field">
      <legend className="field-label">{label} (facoltativo)</legend>
      <div className="chips">
        {options.map((option) => (
          <label className="chip" key={option.value}>
            <input type="radio" name={name} value={option.value} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
