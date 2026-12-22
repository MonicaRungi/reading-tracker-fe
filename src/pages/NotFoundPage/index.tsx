import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <>
      <h1>Pagina non trovata</h1>
      <p>
        Torna alla <Link to="/">pagina iniziale</Link> o vai al <Link to="/supporto">supporto</Link>
        .
      </p>
    </>
  );
}
