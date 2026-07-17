import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import {
  FaRocket,
  FaSatellite,
  FaChartLine,
  FaRobot,
  FaGlobe,
  FaClipboardList,
  FaBell,
  FaCog,
  FaUserAstronaut,
} from "react-icons/fa";

const menuItems = [
  {
    name: "Dashboard",
    path: "/",
    icon: <FaRocket />,
  },
  {
    name: "Mission Control",
    path: "/mission-control",
    icon: <FaSatellite />,
  },
  {
    name: "Telemetry",
    path: "/telemetry",
    icon: <FaChartLine />,
  },
  {
    name: "Orbit",
    path: "/orbit",
    icon: <FaGlobe />,
  },
  {
    name: "AI Assistant",
    path: "/ai",
    icon: <FaRobot />,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: <FaClipboardList />,
  },
  {
    name: "Notifications",
    path: "/notifications",
    icon: <FaBell />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        🚀
        <h2>Mission AI</h2>
      </div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="bottom-profile">

        <FaUserAstronaut size={45} />

        <div>
          <h4>Commander</h4>
          <p>Online</p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;