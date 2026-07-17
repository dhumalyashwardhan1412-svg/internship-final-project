import "./OrbitMap.css";
import {
  FaSatellite,
  FaGlobe,
  FaLocationArrow,
  FaSignal,
} from "react-icons/fa";

function OrbitMap() {
  return (
    <div className="orbit-map-card">
      <div className="orbit-map-header">
        <h2>
          <FaGlobe />
          Orbit Map
        </h2>

        <span className="live-dot">● LIVE</span>
      </div>

      <div className="map-container">
        <img
          src="/images/world-map.png"
          alt="World Map"
          className="world-map"
        />

        {/* Orbit Path */}
        <div className="orbit-line"></div>

        {/* Satellite */}
        <div className="satellite">
          <FaSatellite />
        </div>

        {/* Current Position */}
        <div className="location-pin">
          <FaLocationArrow />
        </div>
      </div>

      <div className="orbit-info">
        <div className="info-box">
          <span>Satellite</span>
          <h4>Mission AI-01</h4>
        </div>

        <div className="info-box">
          <span>Altitude</span>
          <h4>412 km</h4>
        </div>

        <div className="info-box">
          <span>Speed</span>
          <h4>27,600 km/h</h4>
        </div>

        <div className="info-box">
          <span>Latitude</span>
          <h4>18.52° N</h4>
        </div>

        <div className="info-box">
          <span>Longitude</span>
          <h4>73.85° E</h4>
        </div>

        <div className="info-box">
          <span>Status</span>
          <h4 className="status">
            <FaSignal /> Active
          </h4>
        </div>
      </div>
    </div>
  );
}

export default OrbitMap;