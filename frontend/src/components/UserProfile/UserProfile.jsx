import "./UserProfile.css";
import {
  FaUserAstronaut,
  FaEnvelope,
  FaSatellite,
  FaCircle,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function UserProfile() {
  return (
    <div className="user-profile">

      <div className="profile-top">

        <div className="avatar">
          <FaUserAstronaut />
        </div>

        <h2>Mission Commander</h2>

        <p>John Anderson</p>

        <div className="online-status">
          <FaCircle />
          <span>Online</span>
        </div>

      </div>

      <div className="profile-info">

        <div className="info-card">
          <FaEnvelope />
          <div>
            <h4>Email</h4>
            <p>commander@nasa.gov</p>
          </div>
        </div>

        <div className="info-card">
          <FaSatellite />
          <div>
            <h4>Mission Role</h4>
            <p>Mission Director</p>
          </div>
        </div>

      </div>

      <div className="profile-actions">

        <button className="settings-btn">
          <FaCog />
          Settings
        </button>

        <button className="logout-btn">
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>
  );
}

export default UserProfile;