import "./AIAssistant.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import AIChat from "../../components/AIChat";
import VoiceAssistant from "../../components/VoiceAssistant";
import ReportGenerator from "../../components/ReportGenerator";
import Notification from "../../components/Notification";
import Charts from "../../components/Charts";

function AIAssistant() {
  return (
    <div className="assistant-page">

      <Sidebar />

      <div className="assistant-wrapper">

        <Navbar />

        <div className="assistant-header">
          <div>
            <h1>🤖 AI Mission Assistant</h1>
            <p>
              Analyze telemetry, generate reports and interact with the mission AI.
            </p>
          </div>

          <VoiceAssistant />
        </div>

        <section className="assistant-chat">
          <AIChat />
        </section>

        <section className="assistant-grid">

          <div>
            <Charts />
          </div>

          <div>
            <Notification />
          </div>

        </section>

        <section className="assistant-report">
          <ReportGenerator />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default AIAssistant;