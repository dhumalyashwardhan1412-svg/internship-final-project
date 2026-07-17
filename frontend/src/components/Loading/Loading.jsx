import "./Loading.css";
import { FaSatellite, FaGlobe } from "react-icons/fa";

function Loading() {
  return (
    <div className="loading-screen">

      <div className="stars"></div>

      <div className="loader-container">

        <div className="earth">
          <FaGlobe />
        </div>

        <div className="orbit">

          <div className="satellite">
            <FaSatellite />
          </div>

        </div>

        <h2>AI Mission Control</h2>

        <p>Initializing Space Systems...</p>

        <div className="progress">

          <div className="progress-bar"></div>

        </div>

      </div>

    </div>
  );
}

export default Loading;