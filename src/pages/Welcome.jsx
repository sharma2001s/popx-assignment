import { useNavigate } from "react-router-dom";
import "../styles/welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet</p>

        <button onClick={() => navigate("/signup")} className="primary">
          Create Account
        </button>

        <button onClick={() => navigate("/login")} className="secondary">
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;