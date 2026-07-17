import "./MissionTimeline.css";
import {
  FaRocket,
  FaSatellite,
  FaBroadcastTower,
  FaRobot,
  FaCheckCircle,
} from "react-icons/fa";

const timeline = [
  {
    id: 1,
    title: "Mission Launch",
    description: "Spacecraft launched successfully from launch pad.",
    time: "08:30 UTC",
    icon: <FaRocket />,
    status: "completed",
  },
  {
    id: 2,
    title: "Orbit Insertion",
    description: "Satellite entered designated Earth orbit.",
    time: "09:05 UTC",
    icon: <FaSatellite />,
    status: "completed",
  },
  {
    id: 3,
    title: "Communication Link",
    description: "Ground station established stable communication.",
    time: "09:18 UTC",
    icon: <FaBroadcastTower />,
    status: "active",
  },
  {
    id: 4,
    title: "AI Health Analysis",
    description: "AI completed spacecraft diagnostics.",
    time: "09:45 UTC",
    icon: <FaRobot />,
    status: "pending",
  },
  {
    id: 5,
    title: "Mission Ready",
    description: "All systems verified and operational.",
    time: "10:00 UTC",
    icon: <FaCheckCircle />,
    status: "pending",
  },
];

function MissionTimeline() {
  return (
    <div className="timeline-container">

      <div className="timeline-header">
        <h2>Mission Timeline</h2>
      </div>

      <div className="timeline">

        {timeline.map((item) => (
          <div className="timeline-item" key={item.id}>

            <div className={`timeline-icon ${item.status}`}>
              {item.icon}
            </div>

            <div className="timeline-content">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <span>{item.time}</span>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default MissionTimeline;