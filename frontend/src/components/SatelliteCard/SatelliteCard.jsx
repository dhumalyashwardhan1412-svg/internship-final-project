import "./SatelliteCard.css";
import {
  FaBatteryFull,
  FaGasPump,
  FaSignal,
  FaHeartbeat,
} from "react-icons/fa";

const icons = {
  Battery: <FaBatteryFull />,
  Fuel: <FaGasPump />,
  Signal: <FaSignal />,
  Health: <FaHeartbeat />,
};

function SatelliteCard({
  title,
  value,
  color = "#38bdf8",
}) {
  return (
    <div
      className="satellite-card"
      style={{
        borderTop: `4px solid ${color}`,
      }}
    >
      <div className="card-header">
        <div
          className="card-icon"
          style={{ color }}
        >
          {icons[title]}
        </div>

        <span>{title}</span>
      </div>

      <h2>{value}</h2>

      <div className="progress">

        <div
          className="progress-bar"
          style={{
            background: color,
            width:
              typeof value === "string" && value.includes("%")
                ? value
                : "90%",
          }}
        ></div>

      </div>

      <p className="status">
        ● Live Telemetry
      </p>
    </div>
  );
}

export default SatelliteCard;