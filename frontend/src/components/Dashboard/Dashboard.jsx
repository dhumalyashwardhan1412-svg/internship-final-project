import "./Dashboard.css";

import OrbitMap from "../OrbitMap/OrbitMap";
import SatelliteCard from "../SatelliteCard/SatelliteCard";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Orbit Map */}
      <section className="orbit-map-section">
        <OrbitMap />
      </section>

      {/* Satellite Cards */}
      <section className="top-grid">

        <SatelliteCard
          title="Battery"
          value="96%"
          color="#22c55e"
        />

        <SatelliteCard
          title="Fuel"
          value="74%"
          color="#3b82f6"
        />

        <SatelliteCard
          title="Signal"
          value="Strong"
          color="#f59e0b"
        />

        <SatelliteCard
          title="Health"
          value="Excellent"
          color="#10b981"
        />

      </section>

    </div>
  );
}

export default Dashboard;