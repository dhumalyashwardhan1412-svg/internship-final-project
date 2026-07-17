import "./Notification.css";
import {
  FaBell,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaTimesCircle,
} from "react-icons/fa";

const notifications = [
  {
    id: 1,
    type: "success",
    title: "Mission Successful",
    message: "Satellite entered target orbit successfully.",
    time: "Just now",
    icon: <FaCheckCircle />,
  },
  {
    id: 2,
    type: "warning",
    title: "Battery Warning",
    message: "Battery level dropped below 80%.",
    time: "2 min ago",
    icon: <FaExclamationTriangle />,
  },
  {
    id: 3,
    type: "info",
    title: "Telemetry Updated",
    message: "New telemetry packet received.",
    time: "5 min ago",
    icon: <FaInfoCircle />,
  },
  {
    id: 4,
    type: "danger",
    title: "Communication Lost",
    message: "Ground station signal interrupted.",
    time: "12 min ago",
    icon: <FaTimesCircle />,
  },
];

function Notification() {
  return (
    <div className="notification-panel">

      <div className="notification-header">
        <h2>
          <FaBell />
          Notifications
        </h2>

        <span className="badge">
          {notifications.length}
        </span>
      </div>

      <div className="notification-list">

        {notifications.map((item) => (
          <div
            key={item.id}
            className={`notification-card ${item.type}`}
          >
            <div className="notification-icon">
              {item.icon}
            </div>

            <div className="notification-content">
              <h4>{item.title}</h4>
              <p>{item.message}</p>
              <small>{item.time}</small>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Notification;