import "./Profile.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import UserProfile from "../../components/UserProfile";
import Notification from "../../components/Notification";
import Charts from "../../components/Charts";

function Profile() {
  return (
    <div className="profile-page">

      <Sidebar />

      <div className="profile-wrapper">

        <Navbar />

        <div className="profile-header">

          <h1>👨‍🚀 User Profile</h1>

          <p>
            Manage your profile, activity and mission statistics.
          </p>

        </div>

        <section className="profile-top">

          <div className="profile-card">
            <UserProfile />
          </div>

          <div className="profile-stats">

            <div className="stat-box">
              <h2>24</h2>
              <p>Completed Missions</p>
            </div>

            <div className="stat-box">
              <h2>98%</h2>
              <p>Mission Success</p>
            </div>

            <div className="stat-box">
              <h2>156</h2>
              <p>AI Reports</p>
            </div>

          </div>

        </section>

        <section className="profile-middle">
          <Charts />
        </section>

        <section className="profile-bottom">
          <Notification />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default Profile;