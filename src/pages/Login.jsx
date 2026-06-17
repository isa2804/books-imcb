import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await loginUser(email, password);
      navigate("/home");
    } catch (error) {
      alert("E-mail ou senha inválidos");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Books IMCB</h1>
        <p>Entre na sua biblioteca</p>

        <input
          type="email"
          placeholder="E-mail"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Entrar</button>

        <Link to="/register">
          <button className="register-btn">Criar conta</button>
        </Link>
      </div>
    </div>
  );
}

export default Login;