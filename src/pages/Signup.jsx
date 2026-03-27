import { useNavigate } from "react-router-dom";
import "../styles/signup.css";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h2>Create your PopX account</h2>

        <input placeholder="Full Name" />
        <input placeholder="Phone Number" />
        <input placeholder="Email" />
        <input placeholder="Password" />
        <input placeholder="Company Name" />

        <p>Are you an Agency?</p>
        <div>
          <input type="radio" /> Yes
          <input type="radio" /> No
        </div>

        <button onClick={() => navigate("/profile")} className="primary">
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;