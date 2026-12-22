import { Link } from "react-router-dom";
import { ChipGroup } from "@/components/shared/ChipGroup";
import { ContactForm } from "@/components/shared/ContactForm";
import { FormField } from "@/components/shared/FormField";
import { SupportEmail } from "@/components/shared/SupportEmail";

const PLATFORMS = [
  { value: "ios", label: "iPhone" },
  { value: "android", label: "Android" },
] as const;

export function SupportPage() {
  return (
    <article>
      <h1>Come possiamo aiutarti?</h1>
      <p className="lead">
        Segnala un problema o raccontaci cosa miglioreresti. Puoi anche scrivere a <SupportEmail />.
      </p>
      <ContactForm kind="report" submitLabel="Invia segnalazione">
        <FormField
          name="email"
          label="La tua email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="nome@esempio.it"
        />
        <ChipGroup name="platform" label="Dove usi Shelfy" options={PLATFORMS} />
        <FormField
          name="message"
          label="Messaggio"
          multiline
          required
          minLength={10}
          maxLength={2000}
          placeholder="Cosa è successo? Cosa stavi facendo?"
        />
      </ContactForm>
      <h2>Risposte rapide</h2>
      <h3>Non trovo un libro</h3>
      <p>
        Nell'app apri <strong>Cerca</strong>, tocca <strong>?</strong> in alto e invia la richiesta:
        ti avviseremo quando il libro sarà disponibile.
      </p>
      <h3>Voglio eliminare l'account</h3>
      <p>
        Segui le istruzioni della pagina <Link to="/elimina-account">Elimina account</Link>.
      </p>
    </article>
  );
}
