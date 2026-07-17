import "./OrbitVisualization.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import Earth3D from "../../components/Earth3D";
import Satellite3D from "../../components/Satellite3D";
import OrbitViewer from "../../components/OrbitViewer";
import Charts from "../../components/Charts";
import MissionTimeline from "../../components/MissionTimeline";
import AlertPanel from "../../components/AlertPanel";

function OrbitVisualization() {
  return (
    <div className="orbit-page">

      <Sidebar />

      <div className="orbit-wrapper">

        <Navbar />

        <div className="orbit-header">
          <h1>🛰️ Orbit Visualization</h1>
          <p>Monitor satellite orbit, Earth visualization and mission trajectory.</p>
        </div>

        <section className="orbit-3d">
          <Earth3D />
          <Satellite3D />
        </section>

        <section className="orbit-view">
          <OrbitViewer />
        </section>

        <section className="orbit-grid">
          <Charts />
          <MissionTimeline />
        </section>

        <section className="orbit-alerts">
          <AlertPanel />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default OrbitVisualization;