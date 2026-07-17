import "./OrbitViewer.css";
import {
  FaGlobe,
  FaSatellite,
  FaLocationArrow,
  FaSignal,
} from "react-icons/fa";

function OrbitViewer() {
  return (
    <div className="orbit-viewer">

      <div className="orbit-header">
        <h2>Orbit Visualization</h2>

        <span className="live">
          ● LIVE
        </span>
      </div>

      <div className="orbit-container">

        <div className="earth">
          <FaGlobe />
        </div>

        <div className="orbit-ring">

          <div className="satellite">
            <FaSatellite />
          </div>

        </div>

      </div>

      <div className="orbit-info">

        <div className="info-card">
          <FaLocationArrow />
          <div>
            <h4>Altitude</h4>
            <p>550 km</p>
          </div>
        </div>

        <div className="info-card">
          <FaSignal />
          <div>
            <h4>Signal</h4>
            <p>Strong</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default OrbitViewer;