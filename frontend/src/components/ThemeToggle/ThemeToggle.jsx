import "./ThemeToggle.css";
import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      setDarkMode(false);
      document.body.classList.add("light-theme");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;

    setDarkMode(newTheme);

    if (newTheme) {
      document.body.classList.remove("light-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light-theme");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="theme-toggle">

      <span>
        {darkMode ? <FaMoon /> : <FaSun />}
      </span>

      <button
        className={darkMode ? "active" : ""}
        onClick={toggleTheme}
      >
        <div className="toggle-circle"></div>
      </button>

    </div>
  );
}

export default ThemeToggle;