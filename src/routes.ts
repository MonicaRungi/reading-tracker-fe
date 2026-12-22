import type { ComponentType } from "react";
import { DeleteAccountPage } from "@/pages/DeleteAccountPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { SupportPage } from "@/pages/SupportPage";
import { TermsPage } from "@/pages/TermsPage";

export interface PageRoute {
  path: string;
  Page: ComponentType;
  title: string;
  description: string;
}

/** Tutte le pagine: router, titoli e file scritti dalla build (`scripts/prerender.mjs`). */
export const routes: PageRoute[] = [
  {
    path: "/",
    Page: HomePage,
    title: "Shelfy, la tua libreria personale",
    description:
      "Shelfy tiene traccia dei libri che leggi: libreria, avanzamento, obiettivi e scaffali.",
  },
  {
    path: "/privacy",
    Page: PrivacyPage,
    title: "Privacy · Shelfy",
    description: "Quali dati usa Shelfy, perché, per quanto tempo e come cancellarli.",
  },
  {
    path: "/termini",
    Page: TermsPage,
    title: "Termini di utilizzo · Shelfy",
    description: "Le regole per usare Shelfy.",
  },
  {
    path: "/elimina-account",
    Page: DeleteAccountPage,
    title: "Eliminare l'account · Shelfy",
    description: "Come eliminare l'account Shelfy e tutti i dati collegati.",
  },
  {
    path: "/supporto",
    Page: SupportPage,
    title: "Supporto · Shelfy",
    description: "Segnala un problema o invia un suggerimento su Shelfy.",
  },
];

/** Per ogni altro indirizzo: Vercel serve `404.html`. */
export const notFoundRoute: PageRoute = {
  path: "/404",
  Page: NotFoundPage,
  title: "Pagina non trovata · Shelfy",
  description: "Questa pagina non esiste.",
};

export function metaFor(pathname: string): PageRoute {
  const path = pathname.replace(/\/+$/, "") || "/";
  return routes.find((route) => route.path === path) ?? notFoundRoute;
}
