import Navbar from "../components/Navbar";

function Home() {
  return (
    <div>
      <Navbar />

      <div className="home-container">
        <section className="home-section">
          <h2>Livros em Alta</h2>
          <div className="card-row">
            <div className="card">Livro 1</div>
            <div className="card">Livro 2</div>
            <div className="card">Livro 3</div>
          </div>
        </section>

        <section className="home-section">
          <h2>Gêneros</h2>
          <div className="card-row">
            <div className="card">Romance</div>
            <div className="card">Fantasia</div>
            <div className="card">Terror</div>
            <div className="card">Drama</div>
          </div>
        </section>

        <section className="home-section">
          <h2>Faixa Etária</h2>
          <div className="card-row">
            <div className="card">Infantil</div>
            <div className="card">Juvenil</div>
            <div className="card">Adolescente</div>
            <div className="card">Adulto</div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;