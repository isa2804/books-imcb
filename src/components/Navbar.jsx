import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Books IMCB</h2>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/library">Biblioteca</Link>
        <Link to="/writer">Escrever</Link>
      </div>
    </nav>
  );
}

export default Navbar;