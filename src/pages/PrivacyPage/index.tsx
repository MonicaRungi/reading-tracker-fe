import { Link } from "react-router-dom";
import { LegalDate } from "@/components/shared/LegalDate";
import { SupportEmail } from "@/components/shared/SupportEmail";
import { siteConfig } from "@/lib/siteConfig";

export function PrivacyPage() {
  return (
    <article className="legal">
      <h1>Informativa sulla privacy</h1>
      <p className="note">
        In vigore dal <LegalDate />
      </p>
      <p className="lead">
        <strong>La tua privacy è importante per noi.</strong>
      </p>
      <p>
        Shelfy nasce per aiutarti a organizzare le tue letture e tenere traccia dei libri che ami.
        Per farlo utilizza alcuni tuoi dati, ma sempre con uno scopo preciso: offrirti il servizio e
        farlo funzionare al meglio.
      </p>
      <p>
        Non utilizziamo i tuoi dati per mostrarti pubblicità, non facciamo profilazione e non
        vendiamo informazioni personali a nessuno. Hai sempre la possibilità di eliminare il tuo
        account e i dati associati.
      </p>

      <h2>Chi si occupa dei tuoi dati</h2>
      <p>Il titolare del trattamento è {siteConfig.ownerName}, sviluppatrice di Shelfy.</p>
      <p>
        Se hai domande, dubbi o vuoi semplicemente saperne di più su come vengono utilizzati i tuoi
        dati, puoi scriverci a <SupportEmail />. Saremo felici di aiutarti.
      </p>

      <h2>Quali dati utilizziamo</h2>
      <p>
        Utilizziamo solo le informazioni necessarie per offrirti le funzionalità di Shelfy. Ecco
        quali sono e perché.
      </p>
      <h3>Il tuo account</h3>
      <p>Puoi accedere a Shelfy utilizzando il tuo account Google o Apple.</p>
      <p>
        Quando crei un account riceviamo alcune informazioni, come il tuo identificativo,
        l'indirizzo email e il nome. Con Google possiamo ricevere anche la foto del profilo. Se
        scegli Apple, puoi decidere di nascondere il tuo indirizzo email.
      </p>
      <p>
        Non abbiamo mai accesso alla tua password: l'autenticazione viene gestita direttamente da
        Google o Apple.
      </p>
      <p>
        Se decidi di modificare il nome del tuo profilo su Shelfy, salveremo il nome che hai scelto.
      </p>
      <h3>La tua libreria</h3>
      <p>Shelfy conserva le informazioni che inserisci per organizzare le tue letture, come:</p>
      <ul>
        <li>I libri che aggiungi alla tua libreria.</li>
        <li>Il loro stato di lettura e le relative date.</li>
        <li>Le pagine lette e i progressi giornalieri.</li>
        <li>I voti che assegni.</li>
        <li>Gli scaffali che crei.</li>
        <li>I tuoi obiettivi e badge.</li>
        <li>I promemoria sulle uscite dei libri.</li>
        <li>Il tema che scegli e le notifiche che ricevi nell'app.</li>
      </ul>
      <p>
        Sono le informazioni che permettono a Shelfy di ricordare i tuoi progressi e accompagnarti
        nelle tue letture.
      </p>
      <h3>Le foto dei libri</h3>
      <p>
        Se scegli di aggiungere una foto del dorso di un libro, l'immagine viene ritagliata
        direttamente sul tuo telefono. Sul nostro server viene salvata soltanto la versione finale,
        in uno spazio privato accessibile al tuo account.
      </p>
      <p>
        La fotocamera e la galleria vengono utilizzate esclusivamente quando scegli tu di aggiungere
        una foto o di inquadrare un codice a barre.
      </p>
      <p>
        Anche la scansione dei codici a barre avviene direttamente sul telefono: ai nostri server
        viene inviato soltanto il codice ISBN del libro.
      </p>
      <h3>Importare la libreria da Goodreads</h3>
      <p>
        Se vuoi trasferire la tua libreria da Goodreads, puoi caricare il file di esportazione
        direttamente nell'app.
      </p>
      <p>
        Il file viene inviato temporaneamente al nostro server per leggere le informazioni sui
        libri. Non viene conservato: una volta completata l'importazione, restano soltanto i dati
        importati nella tua libreria Shelfy.
      </p>
      <h3>Cercare nuovi libri</h3>
      <p>
        Quando cerchi un libro, Shelfy può inviare il testo della ricerca o il codice ISBN a Google
        Books e Open Library, per recuperare le informazioni e aiutarti a trovare quello che cerchi.
      </p>
      <p>Queste richieste partono dal nostro server e non dicono chi sei.</p>
      <p>
        Le copertine vengono invece scaricate direttamente dai siti che le ospitano: quasi sempre
        Google Books e Open Library, a volte il sito dell'editore. Questo significa che possono
        ricevere l'indirizzo IP del tuo telefono durante il download.
      </p>
      <h3>Le tue richieste e segnalazioni</h3>
      <p>
        Se ci chiedi di aggiungere un libro al catalogo oppure ci contatti attraverso il sito,
        utilizziamo le informazioni che ci invii esclusivamente per gestire la richiesta,
        risponderti o aiutarti a risolvere eventuali problemi.
      </p>
      <h3>Quando qualcosa non funziona</h3>
      <p>
        A volte le app possono avere qualche problema. Per aiutarci a individuare e correggere
        eventuali errori, Shelfy può inviare automaticamente un rapporto tecnico.
      </p>
      <p>
        Questi rapporti possono contenere informazioni come il tipo di errore, il modello del
        telefono, la versione del sistema operativo e dell'app e alcune operazioni tecniche
        effettuate prima del problema.
      </p>
      <p>
        Non aggiungiamo a questi rapporti il tuo nome o il tuo indirizzo email. Ci servono soltanto
        per capire cosa non ha funzionato e migliorare l'app.
      </p>

      <h2>Perché utilizziamo questi dati</h2>
      <p>
        Ogni dato che raccogliamo ha una ragione precisa. In particolare, ci basiamo su queste
        condizioni previste dalla normativa:
      </p>
      <ul>
        <li>
          <strong>Per offrirti Shelfy:</strong> utilizziamo i dati necessari per creare e gestire il
          tuo account, salvare la tua libreria, gestire le foto, importare i libri, effettuare
          ricerche e rispondere alle tue richieste. È quanto serve per fornirti il servizio che hai
          richiesto.
        </li>
        <li>
          <strong>Per mantenere l'app sicura e funzionante:</strong> utilizziamo i rapporti tecnici
          e le informazioni necessarie per prevenire abusi e proteggere il servizio. Questo rientra
          nel nostro legittimo interesse. Se lo desideri, puoi opporti scrivendoci.
        </li>
        <li>
          <strong>Per rispettare la legge:</strong> quando siamo tenuti a conservare o trattare
          determinate informazioni per obblighi normativi.
        </li>
      </ul>
      <p>
        Alcune informazioni sono indispensabili per utilizzare Shelfy, come quelle necessarie alla
        creazione dell'account. Altre, come foto, importazioni e richieste, vengono utilizzate
        soltanto se scegli di usufruire delle relative funzionalità.
      </p>

      <h2>Chi ci aiuta a gestire Shelfy</h2>
      <p>
        Per far funzionare l'app ci affidiamo ad alcuni servizi esterni specializzati. Li
        utilizziamo per attività specifiche, senza condividere più informazioni del necessario.
      </p>
      <ul>
        <li>
          <strong>Supabase:</strong> gestisce il database, l'accesso agli account e l'archiviazione
          dei file. I dati sono conservati a Francoforte, in Germania.
        </li>
        <li>
          <strong>Sentry:</strong> ci aiuta a individuare e correggere gli errori tecnici dell'app.
          I suoi server utilizzati per questo servizio si trovano in Germania.
        </li>
        <li>
          <strong>Vercel:</strong> ospita e pubblica il sito di Shelfy e registra gli accessi per
          esigenze tecniche.
        </li>
        <li>
          <strong>Resend:</strong> ci avvisa quando riceviamo una nuova richiesta dall'app o dal
          sito. Le notifiche inviate non contengono i tuoi dati personali.
        </li>
        <li>
          <strong>Google:</strong> ospita la casella email che utilizziamo per il supporto.
        </li>
      </ul>
      <p>
        Per accedere a Shelfy puoi inoltre utilizzare Google o Apple. In questo caso,
        l'autenticazione viene gestita direttamente da loro, secondo le rispettive informative sulla
        privacy.
      </p>
      <p>
        Alcuni dei servizi utilizzati hanno sede negli Stati Uniti. Quando i dati vengono trattati
        al di fuori dello Spazio economico europeo, il trasferimento avviene con le garanzie
        previste dal GDPR, come le clausole contrattuali standard o il Data Privacy Framework.
      </p>

      <h2>Per quanto tempo conserviamo i tuoi dati</h2>
      <p>Non conserviamo le informazioni più a lungo del necessario. I tempi previsti sono:</p>
      <ul>
        <li>
          <strong>Account e libreria:</strong> fino a quando decidi di eliminare il tuo account.
        </li>
        <li>
          <strong>Notifiche dell'app:</strong> circa 30 giorni.
        </li>
        <li>
          <strong>Storico delle pagine lette:</strong> circa 42 giorni per i dati giornalieri. Il
          totale dei progressi rimane invece nel tuo profilo.
        </li>
        <li>
          <strong>Rapporti di errore:</strong> fino a un massimo di 30 giorni.
        </li>
        <li>
          <strong>Richieste e segnalazioni dal sito:</strong> fino a un massimo di 12 mesi.
        </li>
      </ul>

      <h2>Vuoi eliminare il tuo account?</h2>
      <p>Puoi farlo in qualsiasi momento, direttamente dall'app.</p>
      <p>
        Ti basta andare in <strong>Profilo → menu ⋯ → Elimina account</strong>.
      </p>
      <p>
        L'eliminazione comporta la cancellazione del tuo account e dei dati personali associati,
        comprese letture, scaffali, obiettivi, badge, notifiche, richieste di libri e foto dei
        dorsi.
      </p>
      <p>
        Se non hai più accesso all'app, puoi utilizzare la pagina{" "}
        <Link to="/elimina-account">Elimina account</Link>.
      </p>
      <p>
        Una piccola precisazione: le informazioni generali sui libri, come titolo e autore,
        rimangono nel catalogo comune di Shelfy. Non sono infatti informazioni legate al tuo account
        personale.
      </p>

      <h2>I tuoi diritti</h2>
      <p>I tuoi dati sono tuoi e hai sempre il diritto di sapere come vengono utilizzati.</p>
      <p>In qualsiasi momento puoi chiederci di:</p>
      <ul>
        <li>Sapere quali dati personali conserviamo.</li>
        <li>Correggere eventuali informazioni inesatte.</li>
        <li>Cancellare i tuoi dati.</li>
        <li>Ricevere una copia dei tuoi dati.</li>
        <li>Limitare il loro utilizzo.</li>
        <li>Opporti a determinati trattamenti.</li>
      </ul>
      <p>
        Per esercitare questi diritti, o semplicemente per avere maggiori informazioni, puoi
        scriverci a <SupportEmail />.
      </p>
      <p>
        Cercheremo di risponderti nel più breve tempo possibile e comunque entro un mese dalla
        richiesta.
      </p>
      <p>
        Se ritieni che qualcosa non sia stato gestito correttamente, hai anche il diritto di
        presentare un reclamo al{" "}
        <a href="https://www.garanteprivacy.it" rel="noopener">
          Garante per la protezione dei dati personali
        </a>
        .
      </p>

      <h2>Shelfy e i più piccoli</h2>
      <p>Shelfy non è pensata per chi ha meno di 14 anni.</p>
      <p>
        Se pensi che un minore di questa età ci abbia fornito i propri dati personali, contattaci:
        verificheremo la situazione e li cancelleremo.
      </p>

      <h2>E il sito?</h2>
      <p>Il sito di Shelfy non utilizza cookie né strumenti di statistica.</p>

      <h2>Eventuali modifiche a questa informativa</h2>
      <p>
        Shelfy può evolversi e, insieme all'app, potrebbero cambiare anche alcune modalità di
        trattamento dei dati.
      </p>
      <p>
        Se dovessimo apportare modifiche a questa informativa, aggiorneremo questa pagina indicando
        la nuova data di entrata in vigore.
      </p>
      <p>In caso di cambiamenti importanti, ti avviseremo anche direttamente attraverso l'app.</p>
      <p>
        <strong>Grazie per aver scelto Shelfy. Buona lettura!</strong>
      </p>
    </article>
  );
}
