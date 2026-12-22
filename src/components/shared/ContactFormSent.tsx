interface ContactFormSentProps {
  onReset: () => void;
}

/** Conferma al posto del modulo inviato. */
export function ContactFormSent({ onReset }: ContactFormSentProps) {
  return (
    <div className="card sent" role="status">
      <img src="/books-hero.png" alt="" width={120} />
      <h2>Richiesta inviata</h2>
      <p>Grazie! Ti risponderemo via email.</p>
      <button className="button-ghost" type="button" onClick={onReset}>
        Invia un'altra richiesta
      </button>
    </div>
  );
}
