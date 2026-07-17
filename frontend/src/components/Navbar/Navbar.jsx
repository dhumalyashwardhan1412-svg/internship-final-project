import "./Navbar.css";
import {
  FaBell,
  FaSearch,
  FaMoon,
  FaSun,
  FaUserCircle
} from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <nav className="navbar">

      <div className="navbar-left">
        <h2>🚀 AI Mission Control</h2>
      </div>

      <div className="navbar-center">

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search satellites..."
          />
        </div>

      </div>

      <div className="navbar-right">

        <button
          className="icon-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button className="icon-btn">
          <FaBell />
          <span className="badge">4</span>
        </button>

        <div className="profile">

          <FaUserCircle size={36} />

          <div>
            <h4>Commander</h4>
            <span>Mission Director</span>
          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;