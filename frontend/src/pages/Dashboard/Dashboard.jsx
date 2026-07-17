import "./Dashboard.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import ThemeToggle from "../../components/ThemeToggle";
import VoiceAssistant from "../../components/VoiceAssistant";

import SatelliteCard from "../../components/SatelliteCard";
import HealthStatus from "../../components/HealthStatus";
import AlertPanel from "../../components/AlertPanel";

import Earth3D from "../../components/Earth3D";
import Satellite3D from "../../components/Satellite3D";

import OrbitViewer from "../../components/OrbitViewer";
import Charts from "../../components/Charts";

import TelemetryTable from "../../components/TelemetryTable";
import MissionTimeline from "../../components/MissionTimeline";

import AIChat from "../../components/AIChat";
import ReportGenerator from "../../components/ReportGenerator";

import Notification from "../../components/Notification";
import UserProfile from "../../components/UserProfile";

function Dashboard() {
  return (
    <div className="dashboard-page">
      <Sidebar />

      <div className="dashboard-wrapper">
        <Navbar />

        <div className="dashboard-tools">
          <ThemeToggle />
          <VoiceAssistant />
        </div>

        <div className="dashboard-content">
          <section className="top-grid">
            <SatelliteCard />
            <HealthStatus />
            <AlertPanel />
          </section>

          <section className="space-grid">
            <Earth3D />
            <Satellite3D />
          </section>

          <section className="orbit-grid">
            <OrbitViewer />
          </section>

          <section className="chart-grid">
            <Charts />
          </section>

          <section className="telemetry-grid">
            <TelemetryTable />
            <MissionTimeline />
          </section>

          <section className="bottom-grid">
            <AIChat />
            <ReportGenerator />
          </section>

          <section className="profile-grid">
            <Notification />
            <UserProfile />
          </section>
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;