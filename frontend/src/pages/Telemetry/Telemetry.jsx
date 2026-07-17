import "./Telemetry.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import SatelliteCard from "../../components/SatelliteCard";
import HealthStatus from "../../components/HealthStatus";
import TelemetryTable from "../../components/TelemetryTable";
import Charts from "../../components/Charts";
import AlertPanel from "../../components/AlertPanel";
import Notification from "../../components/Notification";

function Telemetry() {
  return (
    <div className="telemetry-page">

      <Sidebar />

      <div className="telemetry-wrapper">

        <Navbar />

        <div className="telemetry-header">
          <h1>📡 Live Telemetry Dashboard</h1>
        </div>

        <section className="telemetry-top">
          <SatelliteCard />
          <HealthStatus />
        </section>

        <section className="telemetry-table">
          <TelemetryTable />
        </section>

        <section className="telemetry-charts">
          <Charts />
        </section>

        <section className="telemetry-bottom">
          <AlertPanel />
          <Notification />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default Telemetry;