# Sito di Shelfy

Pagine pubbliche dell'app: presentazione, privacy, termini, eliminazione account e supporto.
React + Vite, pubblicato su Vercel. La build scrive anche l'HTML di ogni pagina
(`scripts/prerender.mjs`), così i testi si leggono senza JavaScript.

```
src/routes.ts          # elenco delle pagine: percorso, titolo, descrizione
src/pages/<Name>Page/  # una cartella per pagina
src/components/        # layout/ (intestazione, piè di pagina), shared/ (modulo, email, data)
src/lib/siteConfig.ts  # nome, email, data dei testi legali
src/lib/supportRequest.ts  # invio dei moduli alla Edge Function `support-request`
public/sw.js           # spegne la vecchia PWA installata: non rimuovere
```

`pnpm dev`, `pnpm lint`, `pnpm build`. In produzione la build si ferma se in `siteConfig.ts` manca un dato.
Variabili: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.

Se cambia il modo in cui l'app usa i dati (nuovi servizi, nuovi dati, tempi di conservazione)
vanno aggiornati `PrivacyPage`, la data in `siteConfig.ts` e le dichiarazioni negli store.

## La vecchia PWA

Il codice è nel tag `pwa-finale` (`git show pwa-finale:src/...`). `DESIGN.md` e `CONTEXT.md`
la descrivono e restano il riferimento per l'app (`shelfy-mobile`).
