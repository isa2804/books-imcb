import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/auth";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const handleRegister = async () => {
  try {
    await registerUser(email, password);
    navigate("/home");
  } catch (error) {
    alert(error.message);
    console.log(error);
  }
};

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Criar Conta</h1>
        <p>Cadastre-se no Books IMCB</p>

        <input type="text" placeholder="Nome" />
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

        <button onClick={handleRegister}>Cadastrar</button>

        <Link to="/">
          <button className="register-btn">Voltar</button>
        </Link>
      </div>
    </div>
  );
}

export default Register;