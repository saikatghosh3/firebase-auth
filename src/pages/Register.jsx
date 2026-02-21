import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase.config";
import { useNavigate, Link } from "react-router-dom";
import "../styles/auth.css";

const Register = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName: name });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Image Side */}
        <div className="auth-image-side">
          <div className="auth-image-content">
            <h2>Join Us Today!</h2>
            <p>Create an account and start your journey</p>
            <div className="auth-illustration">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 20 L180 100 L100 180 L20 100 Z" fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 8"/>
                <circle cx="100" cy="100" r="40" fill="url(#grad)" opacity="0.6"/>
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor:"#38bdf8", stopOpacity:1}} />
                    <stop offset="100%" style={{stopColor:"#818cf8", stopOpacity:1}} />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="auth-form-side">
          <h2>Create Account</h2>
          
          <form onSubmit={handleRegister}>
            <input name="name" placeholder="Full Name" required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="password" type="password" placeholder="Password" required />
            {error && <p className="error-text">{error}</p>}
            <button className="primary-btn">Register</button>
          </form>

          <p className="link-text">
            Already have account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;