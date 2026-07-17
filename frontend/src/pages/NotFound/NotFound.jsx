import "./NotFound.css";
import { Link } from "react-router-dom";
import { FaRocket } from "react-icons/fa";

function NotFound() {
  return (
    <div className="notfound-page">

      <div className="notfound-card">

        <FaRocket className="rocket-icon" />

        <h1>404</h1>

        <h2>Mission Not Found</h2>

        <p>
          The page you're looking for has drifted out of orbit.
        </p>

        <Link to="/dashboard" className="home-btn">
          Return to Mission Control
        </Link>

      </div>

    </div>
  );
}

export default NotFound;