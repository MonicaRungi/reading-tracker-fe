export function HomePage() {
  return (
    <>
      <section className="hero">
        <img src="/books-hero.png" alt="" width={260} />
        <h1>La tua libreria, sempre con te</h1>
        <p className="lead">
          Con Shelfy tieni traccia dei libri che leggi, di quelli che vuoi leggere e dei tuoi
          progressi.
        </p>
        <p className="note">Shelfy per iPhone e Android è in arrivo.</p>
      </section>
      <section className="cards">
        <article className="card">
          <h2>Libreria</h2>
          <p>Cerca un libro o inquadra il codice a barre, poi segna stato, date e voto.</p>
        </article>
        <article className="card">
          <h2>Obiettivi e badge</h2>
          <p>Scegli quanto leggere e segui i tuoi progressi.</p>
        </article>
        <article className="card">
          <h2>Scaffali</h2>
          <p>Disponi i libri sulle mensole, anche con la foto del loro dorso.</p>
        </article>
      </section>
    </>
  );
}
