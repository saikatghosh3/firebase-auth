import { signOut } from "firebase/auth";
import { auth } from "../firebase.config";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";
import "../styles/auth.css";

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };
  const { dark, setDark } = useTheme();

  return (
    <div className="navbar">
      <h3 className="logo">SecureAuth</h3>
      <div className="nav-right">
        <span className="user-name">
          {user?.displayName || user?.email}
        </span>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
        <button onClick={() => setDark(!dark)} className="theme-btn">
         {dark ? "Light" : "Dark"}
      </button>
      </div>
    </div>
  );
};

export default Navbar;