import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Signin to your PopX account</h2>

        <input placeholder="Email" />
        <input placeholder="Password" />

        <button onClick={() => navigate("/profile")} className="primary">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;