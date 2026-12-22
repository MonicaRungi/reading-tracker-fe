import { Link } from "react-router-dom";
import { LegalDate } from "@/components/shared/LegalDate";
import { SupportEmail } from "@/components/shared/SupportEmail";
import { siteConfig } from "@/lib/siteConfig";

export function TermsPage() {
  return (
    <article className="legal">
      <h1>Termini di utilizzo</h1>
      <p className="note">
        In vigore dal <LegalDate />
      </p>
      <h2>Il servizio</h2>
      <p>
        Shelfy è un'app gratuita per tenere traccia delle proprie letture, sviluppata da{" "}
        {siteConfig.ownerName}. Usandola accetti questi termini.
      </p>
      <h2>Il tuo account</h2>
      <p>
        Accedi con il tuo account Google o Apple e sei responsabile di come lo usi. Per usare Shelfy
        devi avere almeno 14 anni.
      </p>
      <h2>I tuoi contenuti</h2>
      <p>
        Ciò che inserisci resta tuo. Ci permetti solo di salvarlo e mostrartelo per far funzionare
        l'app. Carica solo foto che hai il diritto di usare.
      </p>
      <h2>Cosa non fare</h2>
      <p>
        Non usare Shelfy per attività illegali, per accedere ai dati di altre persone, per
        sovraccaricare il servizio o per inviare richieste automatiche. In caso di abusi possiamo
        sospendere l'account.
      </p>
      <h2>Dati dei libri</h2>
      <p>
        Titoli, descrizioni e copertine arrivano da fonti esterne come Google Books e Open Library e
        appartengono ai rispettivi titolari. Possono contenere errori.
      </p>
      <h2>Disponibilità</h2>
      <p>
        Facciamo il possibile perché Shelfy funzioni bene, ma non possiamo garantire che sia sempre
        disponibile o priva di errori. Possiamo modificarla o interromperla; in quel caso ti
        avviseremo, quando possibile, con un anticipo ragionevole.
      </p>
      <h2>Responsabilità</h2>
      <p>
        Nei limiti consentiti dalla legge, non rispondiamo dei danni indiretti dovuti all'uso
        dell'app. Restano validi i diritti che la legge riconosce ai consumatori.
      </p>
      <h2>Chiudere l'account</h2>
      <p>
        Puoi <Link to="/elimina-account">eliminare l'account</Link> quando vuoi.
      </p>
      <h2>Legge applicabile</h2>
      <p>
        Si applica la legge italiana, salvo le tutele previste dal Paese in cui vivi. Per i
        consumatori è competente il giudice del luogo di residenza.
      </p>
      <h2>Contatti</h2>
      <p>
        Scrivi a <SupportEmail />. Per i dati personali leggi l'
        <Link to="/privacy">informativa sulla privacy</Link>.
      </p>
    </article>
  );
}
