import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { siteConfig } from "@/lib/siteConfig";
import { metaFor } from "@/routes";

/** Intestazione e piè di pagina comuni; a ogni cambio pagina, titolo e ritorno in cima. */
export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = metaFor(pathname).title;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#contenuto">
        Vai al contenuto
      </a>
      <header className="site-header">
        <Link className="brand" to="/">
          <img src="/apple-touch-icon.png" alt="" width={36} height={36} />
          Shelfy
        </Link>
        <nav aria-label="Principale">
          <Link to="/supporto">Supporto</Link>
        </nav>
      </header>
      <main id="contenuto">
        <Outlet />
      </main>
      <footer className="site-footer">
        <nav aria-label="Informazioni">
          <Link to="/privacy">Privacy</Link>
          <Link to="/termini">Termini</Link>
          <Link to="/elimina-account">Elimina account</Link>
          <Link to="/supporto">Supporto</Link>
        </nav>
        <p>Shelfy è un'app di {siteConfig.ownerName}.</p>
      </footer>
    </>
  );
}
