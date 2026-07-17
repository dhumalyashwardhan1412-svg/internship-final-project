import "./Settings.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import ThemeToggle from "../../components/ThemeToggle";
import VoiceAssistant from "../../components/VoiceAssistant";
import UserProfile from "../../components/UserProfile";

function Settings() {
  return (
    <div className="settings-page">

      <Sidebar />

      <div className="settings-wrapper">

        <Navbar />

        <div className="settings-header">
          <h1>⚙️ Settings</h1>
          <p>Configure your AI Mission Control preferences.</p>
        </div>

        <section className="settings-grid">

          <div className="settings-card">
            <h2>User Profile</h2>
            <UserProfile />
          </div>

          <div className="settings-card">
            <h2>Theme</h2>
            <ThemeToggle />
          </div>

          <div className="settings-card">
            <h2>Voice Assistant</h2>
            <VoiceAssistant />
          </div>

          <div className="settings-card">
            <h2>Notification Settings</h2>

            <label>
              <input type="checkbox" defaultChecked />
              Mission Alerts
            </label>

            <label>
              <input type="checkbox" defaultChecked />
              AI Reports
            </label>

            <label>
              <input type="checkbox" />
              Email Notifications
            </label>

          </div>

          <div className="settings-card">
            <h2>Mission Preferences</h2>

            <input
              type="text"
              placeholder="Default Mission Name"
            />

            <input
              type="text"
              placeholder="Ground Station"
            />

          </div>

          <div className="settings-card">
            <button className="save-btn">
              Save Settings
            </button>
          </div>

        </section>

        <Footer />

      </div>

    </div>
  );
}

export default Settings;