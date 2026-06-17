import Navbar from "../components/Navbar";

function Writer() {
  return (
    <div>
      <Navbar />

      <div className="writer-container">
        <h1>Escreva seu Livro</h1>

        <div className="toolbar">
          <select>
            <option>Arial</option>
            <option>Georgia</option>
            <option>Times New Roman</option>
          </select>

          <select>
            <option>14</option>
            <option>18</option>
            <option>24</option>
          </select>

          <input type="color" />
          <button>B</button>
        </div>

        <input
          className="book-title"
          type="text"
          placeholder="Título do seu livro"
        />

        <textarea
          className="writer-area"
          placeholder="Comece a escrever sua história..."
        ></textarea>

        <span className="draft-status">Rascunho salvo automaticamente</span>
      </div>
    </div>
  );
}

export default Writer;