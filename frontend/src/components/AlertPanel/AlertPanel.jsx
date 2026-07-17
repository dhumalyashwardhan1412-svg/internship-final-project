import "./AlertPanel.css";
import {
  FaExclamationTriangle,
  FaCheckCircle,
  FaInfoCircle,
  FaSatelliteDish,
} from "react-icons/fa";

const alerts = [
  {
    id: 1,
    title: "Solar Panel Efficiency Dropped",
    message: "Efficiency decreased by 5%. Monitoring required.",
    type: "warning",
    time: "2 min ago",
    icon: <FaExclamationTriangle />,
  },
  {
    id: 2,
    title: "Communication Stable",
    message: "Signal strength returned to normal.",
    type: "success",
    time: "8 min ago",
    icon: <FaCheckCircle />,
  },
  {
    id: 3,
    title: "Orbit Correction Completed",
    message: "Satellite successfully aligned.",
    type: "info",
    time: "20 min ago",
    icon: <FaSatelliteDish />,
  },
  {
    id: 4,
    title: "Battery Temperature Rising",
    message: "Temperature increased by 2°C.",
    type: "danger",
    time: "35 min ago",
    icon: <FaInfoCircle />,
  },
];

function AlertPanel() {
  return (
    <div className="alert-panel">

      <div className="alert-header">
        <h2>Mission Alerts</h2>
        <span>4 Active</span>
      </div>

      <div className="alert-list">

        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`alert-card ${alert.type}`}
          >

            <div className="alert-icon">
              {alert.icon}
            </div>

            <div className="alert-content">
              <h4>{alert.title}</h4>
              <p>{alert.message}</p>
              <small>{alert.time}</small>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AlertPanel;