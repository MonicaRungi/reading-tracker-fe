/**
 * Dati che compaiono nelle pagine. `null` = ancora da decidere: in locale si
 * vede "[da completare]", su Vercel in produzione la build si ferma
 * (vite.config.ts), così non si pubblica un testo incompleto.
 */
export const siteConfig: {
  ownerName: string;
  supportEmail: string | null;
  legalDate: string | null;
} = {
  /** Titolare del trattamento dei dati (privacy) e fornitore dell'app (termini). */
  ownerName: "Monica Rungi",
  supportEmail: "shelfy.supporto@gmail.com",
  /** Data di entrata in vigore di privacy e termini, es. "10 gennaio 2027". */
  legalDate: "23 dicembre 2026",
};
