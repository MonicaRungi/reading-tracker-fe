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
      <p className="lead">
        <strong>Benvenuto su Shelfy!</strong>
      </p>
      <p>
        Shelfy è un'app gratuita pensata per aiutarti a organizzare le tue letture, tenere traccia
        dei tuoi progressi e costruire la tua libreria personale.
      </p>
      <p>L'app è sviluppata da {siteConfig.ownerName}.</p>
      <p>
        Utilizzando Shelfy, accetti questi termini di utilizzo. Ti invitiamo a leggerli: sono qui
        per spiegare in modo semplice come funziona il servizio e quali sono le regole per
        utilizzarlo.
      </p>

      <h2>Il tuo account</h2>
      <p>Per utilizzare Shelfy puoi accedere con il tuo account Google o Apple.</p>
      <p>
        L'account è personale e sei responsabile del suo utilizzo e delle attività effettuate
        attraverso di esso. Ti chiediamo di utilizzare credenziali e modalità di accesso che ti
        appartengono e di non consentire ad altre persone di accedere al tuo account senza
        autorizzazione.
      </p>
      <p>Per utilizzare Shelfy devi avere almeno 14 anni.</p>

      <h2>I tuoi contenuti restano tuoi</h2>
      <p>
        I libri che aggiungi, le valutazioni, gli scaffali, le foto e tutti gli altri contenuti
        personali che inserisci nell'app restano tuoi.
      </p>
      <p>
        Per permettere a Shelfy di funzionare, ci autorizzi semplicemente a conservarli, elaborarli
        e mostrarteli all'interno del servizio, limitatamente a quanto necessario per offrirti le
        funzionalità dell'app.
      </p>
      <p>
        Se decidi di caricare fotografie, assicurati di avere il diritto di utilizzarle e
        condividerle con il servizio.
      </p>
      <p>
        Non utilizziamo i tuoi contenuti per pubblicità o per finalità estranee al funzionamento di
        Shelfy.
      </p>

      <h2>Un piccolo patto per utilizzare Shelfy</h2>
      <p>
        Shelfy è pensata per essere uno spazio semplice e piacevole in cui organizzare le proprie
        letture. Per mantenerla sicura e funzionante per tutti, ti chiediamo di non utilizzarla per:
      </p>
      <ul>
        <li>Svolgere attività illegali o contrarie alla normativa vigente.</li>
        <li>
          Accedere, o tentare di accedere, agli account e ai dati di altri utenti senza
          autorizzazione.
        </li>
        <li>
          Danneggiare, compromettere o interferire con il funzionamento dell'app e dei suoi sistemi.
        </li>
        <li>Sovraccaricare intenzionalmente i nostri servizi.</li>
        <li>
          Inviare richieste automatiche o utilizzare strumenti che possano interferire con il
          normale funzionamento di Shelfy.
        </li>
      </ul>
      <p>
        Se dovessimo riscontrare un utilizzo improprio o un abuso, potremmo limitare temporaneamente
        l'accesso o sospendere l'account interessato, cercando di intervenire in modo proporzionato
        alla situazione.
      </p>

      <h2>Le informazioni sui libri</h2>
      <p>
        Per aiutarti a trovare e organizzare i libri, Shelfy utilizza informazioni provenienti anche
        da fonti esterne, come Google Books e Open Library.
      </p>
      <p>
        Titoli, descrizioni, autori e copertine appartengono ai rispettivi titolari dei diritti e
        possono essere soggetti alle condizioni delle fonti da cui provengono.
      </p>
      <p>
        Facciamo il possibile per offrire informazioni accurate, ma non possiamo garantire che tutti
        i dati siano sempre completi, aggiornati o privi di errori.
      </p>
      <p>
        Se noti qualche informazione inesatta, puoi <Link to="/supporto">segnalarcela</Link>: ci
        farà piacere ricevere il tuo aiuto per migliorare il catalogo.
      </p>

      <h2>Disponibilità e aggiornamenti</h2>
      <p>
        Lavoriamo per mantenere Shelfy funzionante e offrirti un'esperienza piacevole e affidabile.
      </p>
      <p>
        Come per qualsiasi servizio digitale, però, potrebbero verificarsi interruzioni,
        rallentamenti o errori tecnici. Non possiamo quindi garantire che l'app sia sempre
        disponibile o completamente priva di problemi.
      </p>
      <p>
        Shelfy è un progetto in continua evoluzione: potremmo aggiungere nuove funzionalità,
        migliorare quelle esistenti o modificarne alcune.
      </p>
      <p>
        In alcuni casi potremmo anche dover interrompere il servizio. Se dovesse succedere, ti
        avviseremo, quando possibile, con un anticipo ragionevole.
      </p>

      <h2>Responsabilità</h2>
      <p>
        Ci impegniamo a mantenere Shelfy funzionante e a gestire con attenzione le informazioni che
        ci affidi.
      </p>
      <p>
        Nei limiti consentiti dalla legge, non possiamo essere ritenuti responsabili per eventuali
        danni indiretti derivanti dall'utilizzo dell'app o dall'impossibilità temporanea di
        accedervi.
      </p>
      <p>
        Restano in ogni caso garantiti tutti i diritti e le tutele che la normativa riconosce agli
        utenti e ai consumatori, che non vengono limitati da questi termini.
      </p>

      <h2>Vuoi lasciare Shelfy?</h2>
      <p>
        Nessun problema! Puoi eliminare il tuo account in qualsiasi momento, direttamente dall'app
        oppure attraverso la pagina <Link to="/elimina-account">Elimina account</Link>.
      </p>
      <p>
        Con l'eliminazione verranno rimossi i dati personali associati al tuo account, secondo
        quanto descritto nell'<Link to="/privacy">informativa sulla privacy</Link>.
      </p>

      <h2>Legge applicabile</h2>
      <p>
        Questi termini sono regolati dalla legge italiana, fatti salvi i diritti e le tutele
        inderogabili riconosciuti ai consumatori dalla normativa applicabile nel Paese in cui
        risiedono.
      </p>
      <p>
        Per eventuali controversie con utenti che agiscono come consumatori, sarà competente il
        giudice del luogo di residenza o domicilio del consumatore, quando previsto dalla legge.
      </p>

      <h2>Hai qualche domanda?</h2>
      <p>
        Per qualsiasi dubbio sui termini di utilizzo o sul funzionamento di Shelfy, puoi scriverci a{" "}
        <SupportEmail />.
      </p>
      <p>
        Per sapere come trattiamo e proteggiamo i tuoi dati personali, puoi consultare la nostra{" "}
        <Link to="/privacy">informativa sulla privacy</Link>.
      </p>
      <p>
        <strong>
          Grazie per aver scelto Shelfy e per far parte della nostra piccola libreria!
        </strong>
      </p>
    </article>
  );
}
