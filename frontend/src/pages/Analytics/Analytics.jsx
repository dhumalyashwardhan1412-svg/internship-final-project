import "./Analytics.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import Charts from "../../components/Charts";
import SatelliteCard from "../../components/SatelliteCard";
import HealthStatus from "../../components/HealthStatus";
import AlertPanel from "../../components/AlertPanel";
import TelemetryTable from "../../components/TelemetryTable";
import MissionTimeline from "../../components/MissionTimeline";

function Analytics() {
  return (
    <div className="analytics-page">

      <Sidebar />

      <div className="analytics-wrapper">

        <Navbar />

        <div className="analytics-header">
          <h1>📊 Mission Analytics</h1>
          <p>
            Analyze spacecraft performance, AI predictions and telemetry trends.
          </p>
        </div>

        <section className="analytics-cards">
          <SatelliteCard />
          <HealthStatus />
          <AlertPanel />
        </section>

        <section className="analytics-chart">
          <Charts />
        </section>

        <section className="analytics-grid">
          <TelemetryTable />
          <MissionTimeline />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default Analytics;