import "./MissionControl.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import Earth3D from "../../components/Earth3D";
import Satellite3D from "../../components/Satellite3D";
import OrbitViewer from "../../components/OrbitViewer";
import TelemetryTable from "../../components/TelemetryTable";
import AlertPanel from "../../components/AlertPanel";
import MissionTimeline from "../../components/MissionTimeline";
import AIChat from "../../components/AIChat";
import VoiceAssistant from "../../components/VoiceAssistant";
import Charts from "../../components/Charts";

function MissionControl() {
  return (
    <div className="mission-page">

      <Sidebar />

      <div className="mission-wrapper">

        <Navbar />

        <div className="mission-header">
          <h1>🚀 Mission Control Center</h1>
          <VoiceAssistant />
        </div>

        <section className="mission-3d">
          <Earth3D />
          <Satellite3D />
        </section>

        <section className="orbit-section">
          <OrbitViewer />
        </section>

        <section className="telemetry-section">
          <TelemetryTable />
          <AlertPanel />
        </section>

        <section className="timeline-section">
          <MissionTimeline />
        </section>

        <section className="analytics-section">
          <Charts />
        </section>

        <section className="chat-section">
          <AIChat />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default MissionControl;