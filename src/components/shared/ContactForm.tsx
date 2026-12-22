import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ContactFormSent } from "@/components/shared/ContactFormSent";
import { SupportEmail } from "@/components/shared/SupportEmail";
import { sendSupportRequest, type SendResult, type SupportRequestKind } from "@/lib/supportRequest";

const ERRORS: Record<Exclude<SendResult, "sent">, string> = {
  limit: "Abbiamo già ricevuto troppe richieste. Riprova più tardi o scrivici via email.",
  error: "Invio non riuscito. Controlla la connessione e riprova, oppure scrivici via email.",
};

interface ContactFormProps {
  kind: SupportRequestKind;
  submitLabel: string;
  /** I campi del modulo (`name` = campo inviato). */
  children: ReactNode;
}

/** Modulo verso `support-request`: campo esca per i bot, invio ed esito. */
export function ContactForm({ kind, submitLabel, children }: ContactFormProps) {
  const [status, setStatus] = useState<SendResult | "sending" | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = new FormData(event.currentTarget);
    setStatus("sending");
    setStatus(await sendSupportRequest(kind, fields));
  }

  if (status === "sent") return <ContactFormSent onReset={() => setStatus(null)} />;

  return (
    <form className="card" onSubmit={handleSubmit}>
      {children}
      <div className="trap" aria-hidden="true">
        <label>
          Lascia vuoto
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="hint">
        Useremo questi dati solo per gestire la richiesta. Leggi la{" "}
        <Link to="/privacy">privacy</Link>.
      </p>
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Invio in corso…" : submitLabel}
      </button>
      <p className="form-error" role="alert">
        {status === "error" || status === "limit" ? ERRORS[status] : null}
      </p>
      <noscript>
        <p>
          Per usare il modulo serve JavaScript. In alternativa scrivi a <SupportEmail />.
        </p>
      </noscript>
    </form>
  );
}
