import "./HealthStatus.css";
import {
  FaBatteryFull,
  FaSatelliteDish,
  FaThermometerHalf,
  FaWifi,
} from "react-icons/fa";

const systems = [
  {
    name: "Power System",
    value: "98%",
    icon: <FaBatteryFull />,
    status: "Healthy",
  },
  {
    name: "Communication",
    value: "95%",
    icon: <FaWifi />,
    status: "Stable",
  },
  {
    name: "Thermal",
    value: "87%",
    icon: <FaThermometerHalf />,
    status: "Normal",
  },
  {
    name: "Navigation",
    value: "99%",
    icon: <FaSatelliteDish />,
    status: "Optimal",
  },
];

function HealthStatus() {
  return (
    <div className="health-status">

      <h2>Satellite Health</h2>

      <div className="health-circle">
        <div className="circle">
          <h1>97%</h1>
          <span>Overall Health</span>
        </div>
      </div>

      <div className="system-list">
        {systems.map((item, index) => (
          <div className="system-card" key={index}>
            <div className="icon">{item.icon}</div>

            <div className="details">
              <h4>{item.name}</h4>
              <p>{item.status}</p>
            </div>

            <strong>{item.value}</strong>
          </div>
        ))}
      </div>

    </div>
  );
}

export default HealthStatus;