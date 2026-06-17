import Navbar from "../components/Navbar";

function Library() {
  return (
    <div>
      <Navbar />

      <div className="library-container">
        <h1>Minha Biblioteca</h1>

        <section className="library-section">
          <h2>Lidos</h2>
          <div className="card-row">
            <div className="card">Livro Lido 1</div>
            <div className="card">Livro Lido 2</div>
          </div>
        </section>

        <section className="library-section">
          <h2>Favoritos</h2>
          <div className="card-row">
            <div className="card">Favorito 1</div>
            <div className="card">Favorito 2</div>
          </div>
        </section>

        <section className="library-section">
          <h2>Quero Ler</h2>
          <div className="card-row">
            <div className="card">Quero Ler 1</div>
            <div className="card">Quero Ler 2</div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Library;