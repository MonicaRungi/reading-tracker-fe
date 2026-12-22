import { ContactForm } from "@/components/shared/ContactForm";
import { FormField } from "@/components/shared/FormField";
import { SupportEmail } from "@/components/shared/SupportEmail";

export function DeleteAccountPage() {
  return (
    <article>
      <h1>Eliminare l'account Shelfy</h1>
      <p className="lead">Puoi eliminare il tuo account e i dati collegati in qualsiasi momento.</p>
      <h2>Dall'app, subito</h2>
      <ol>
        <li>
          Apri Shelfy e vai in <strong>Profilo</strong>.
        </li>
        <li>
          Tocca il menu <strong>⋯</strong> in alto a destra.
        </li>
        <li>
          Scegli <strong>Elimina account</strong> e conferma.
        </li>
      </ol>
      <p>
        Se accedi con Apple dovrai confermare di nuovo l'accesso: serve a scollegare Shelfy dal tuo
        Apple Account.
      </p>
      <h2>Cosa viene eliminato</h2>
      <p>
        Account e profilo, libreria, avanzamento, voti, scaffali, foto dei dorsi, obiettivi, badge,
        notifiche, promemoria e richieste di libri. L'eliminazione è definitiva. Le informazioni
        generali sui libri restano nel catalogo comune, senza legami con te.
      </p>
      <h2>Se non hai più l'app</h2>
      <p>
        Invia la richiesta con l'indirizzo email del tuo account Shelfy. Ti scriveremo a
        quell'indirizzo per avere conferma, poi elimineremo l'account entro 30 giorni.
      </p>
      <ContactForm kind="account_deletion" submitLabel="Richiedi eliminazione">
        <FormField
          name="email"
          label="Email dell'account"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="nome@esempio.it"
        />
        <FormField name="message" label="Note" multiline maxLength={2000} />
      </ContactForm>
      <p>
        Hai usato "Nascondi la mia email" di Apple? Scrivici a <SupportEmail />.
      </p>
    </article>
  );
}
