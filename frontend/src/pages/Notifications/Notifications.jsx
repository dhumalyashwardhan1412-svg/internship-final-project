import "./Notifications.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import Notification from "../../components/Notification";
import AlertPanel from "../../components/AlertPanel";

const notifications = [
  {
    id: 1,
    title: "Battery Warning",
    message: "Battery level dropped below 25%.",
    time: "2 min ago",
    status: "warning",
  },
  {
    id: 2,
    title: "Orbit Updated",
    message: "Satellite orbit has been successfully adjusted.",
    time: "10 min ago",
    status: "success",
  },
  {
    id: 3,
    title: "Signal Lost",
    message: "Temporary communication interruption detected.",
    time: "20 min ago",
    status: "danger",
  },
  {
    id: 4,
    title: "AI Report Ready",
    message: "Mission report generated successfully.",
    time: "45 min ago",
    status: "info",
  },
];

function Notifications() {
  return (
    <div className="notifications-page">

      <Sidebar />

      <div className="notifications-wrapper">

        <Navbar />

        <div className="notifications-header">
          <h1>🔔 Notifications Center</h1>
          <p>View mission alerts and AI-generated notifications.</p>
        </div>

        <section className="notifications-grid">

          <div className="notification-list">

            <h2>Recent Notifications</h2>

            {notifications.map((item) => (
              <div
                key={item.id}
                className={`notification-item ${item.status}`}
              >
                <h3>{item.title}</h3>

                <p>{item.message}</p>

                <span>{item.time}</span>
              </div>
            ))}

          </div>

          <div>

            <Notification />

            <div style={{ marginTop: "20px" }}>
              <AlertPanel />
            </div>

          </div>

        </section>

        <Footer />

      </div>

    </div>
  );
}

export default Notifications;