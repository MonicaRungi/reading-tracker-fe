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
        In breve: Shelfy usa i tuoi dati solo per farti gestire le tue letture. Niente pubblicità,
        niente profilazione, niente vendita di dati. Puoi eliminare l'account e i tuoi dati quando
        vuoi.
      </p>

      <h2>Chi è il titolare</h2>
      <p>
        Il titolare del trattamento è {siteConfig.ownerName}, che sviluppa Shelfy. Per qualsiasi
        domanda sui tuoi dati scrivi a <SupportEmail />.
      </p>

      <h2>Quali dati usiamo e perché</h2>
      <h3>Account</h3>
      <p>
        Accedi con Google o con Apple. Riceviamo il tuo identificativo, l'indirizzo email, il nome
        e, con Google, la foto del profilo. Con Apple puoi nascondere la tua email. Non riceviamo
        mai la tua password. Se cambi il nome nel profilo, salviamo quello che scrivi.
      </p>
      <h3>Le tue letture</h3>
      <p>
        Salviamo ciò che inserisci: libri, stato, date, pagine lette, voti, scaffali, obiettivi,
        badge, promemoria di uscita, tema scelto e notifiche dell'app.
      </p>
      <h3>Foto dei dorsi</h3>
      <p>
        Se aggiungi la foto del dorso di un libro, viene ritagliata sul tuo telefono. Salviamo solo
        il risultato, in uno spazio privato accessibile al tuo account. Fotocamera e foto si usano
        solo quando lo scegli tu; il codice a barre viene letto sul telefono e a noi arriva solo il
        codice ISBN.
      </p>
      <h3>Importazione da Goodreads</h3>
      <p>
        Se importi la tua libreria, il file che scegli viene inviato al nostro server per leggerne i
        libri. Il file non viene conservato: restano solo i dati importati nella tua libreria.
      </p>
      <h3>Ricerca dei libri</h3>
      <p>
        Quando cerchi un libro, il nostro server può inoltrare il testo o il codice ISBN a Google
        Books e Open Library, senza dire chi sei. Le copertine si scaricano direttamente dai loro
        siti, che quindi possono vedere l'indirizzo IP del tuo telefono.
      </p>
      <h3>Richieste e segnalazioni</h3>
      <p>
        Se ci chiedi di aggiungere un libro o ci scrivi dal sito, usiamo ciò che invii per
        risponderti e risolvere il problema.
      </p>
      <h3>Errori e prestazioni dell'app</h3>
      <p>
        L'app invia rapporti tecnici su errori e tempi di risposta: tipo di problema, modello del
        telefono, versione del sistema e dell'app e operazioni tecniche precedenti. Servono a
        correggere i problemi e a rendere Shelfy più veloce. Non vi aggiungiamo il tuo nome o la tua
        email.
      </p>

      <h2>Su quali basi</h2>
      <ul>
        <li>
          <strong>Per fornirti il servizio</strong> che hai richiesto: account, letture, foto,
          importazione, ricerca e richieste.
        </li>
        <li>
          <strong>Per il nostro legittimo interesse</strong> a mantenere Shelfy sicura e
          funzionante: rapporti tecnici e protezione dagli abusi. Puoi opporti scrivendoci.
        </li>
        <li>
          <strong>Per obblighi di legge</strong>, quando si applicano.
        </li>
      </ul>
      <p>
        Senza i dati dell'account non è possibile usare Shelfy. Foto, importazione, richieste e
        segnalazioni sono facoltative.
      </p>

      <h2>Chi tratta i dati per noi</h2>
      <ul>
        <li>
          <strong>Supabase</strong>: database, accesso e file. I dati sono salvati a Francoforte, in
          Germania.
        </li>
        <li>
          <strong>Sentry</strong>: rapporti tecnici su errori e prestazioni, sui suoi server in
          Germania.
        </li>
        <li>
          <strong>Vercel</strong>: pubblica questo sito e ne registra gli accessi tecnici.
        </li>
        <li>
          <strong>Resend</strong>: ci avvisa quando arriva una richiesta. L'avviso non contiene i
          tuoi dati.
        </li>
        <li>
          <strong>Google</strong>: ospita la casella email di supporto.
        </li>
      </ul>
      <p>
        Google e Apple gestiscono l'accesso con i loro account secondo le proprie informative.
        Alcuni di questi fornitori hanno sede negli Stati Uniti: se i dati vengono trattati fuori
        dallo Spazio economico europeo, il trasferimento avviene con le garanzie previste dal GDPR,
        come le clausole contrattuali standard o il Data Privacy Framework.
      </p>

      <h2>Per quanto tempo li conserviamo</h2>
      <ul>
        <li>
          <strong>Account e letture</strong>: finché non li elimini.
        </li>
        <li>
          <strong>Notifiche dell'app</strong>: circa 30 giorni.
        </li>
        <li>
          <strong>Pagine lette giorno per giorno</strong>: circa 42 giorni. Il totale resta nel tuo
          profilo.
        </li>
        <li>
          <strong>Rapporti tecnici</strong>: al massimo 90 giorni.
        </li>
        <li>
          <strong>Segnalazioni e richieste dal sito</strong>: al massimo 12 mesi.
        </li>
      </ul>

      <h2>Eliminare i dati</h2>
      <p>
        Dall'app: <strong>Profilo → menu ⋯ → Elimina account</strong>. Vengono cancellati account,
        letture, scaffali, obiettivi, badge, notifiche, richieste di libri e foto dei dorsi. Se non
        hai più l'app, usa la pagina <Link to="/elimina-account">Elimina account</Link>. Le
        informazioni generali sui libri, come titolo e autore, restano nel catalogo comune perché
        non riguardano te.
      </p>

      <h2>I tuoi diritti</h2>
      <p>
        Puoi chiederci di accedere ai tuoi dati, correggerli, cancellarli, riceverne una copia,
        limitarne l'uso oppure opporti. Scrivi a <SupportEmail />: rispondiamo entro un mese. Puoi
        anche presentare un reclamo al{" "}
        <a href="https://www.garanteprivacy.it" rel="noopener">
          Garante per la protezione dei dati personali
        </a>
        .
      </p>

      <h2>Minori</h2>
      <p>
        Shelfy non è pensata per chi ha meno di 14 anni. Se pensi che un minore ci abbia fornito dei
        dati, scrivici e li cancelleremo.
      </p>

      <h2>Questo sito</h2>
      <p>Il sito non usa cookie né strumenti di statistica.</p>

      <h2>Modifiche</h2>
      <p>
        Se cambia il modo in cui usiamo i dati aggiorneremo questa pagina e la data in alto. Per le
        novità importanti ti avviseremo nell'app.
      </p>
    </article>
  );
}
