import "./Reports.css";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";

import ReportGenerator from "../../components/ReportGenerator";
import Notification from "../../components/Notification";
import Charts from "../../components/Charts";

const reports = [
  {
    id: "MR-001",
    mission: "Apollo-X",
    date: "09 Jul 2026",
    status: "Completed",
  },
  {
    id: "MR-002",
    mission: "Mars Explorer",
    date: "08 Jul 2026",
    status: "Completed",
  },
  {
    id: "MR-003",
    mission: "Lunar Probe",
    date: "07 Jul 2026",
    status: "Generating",
  },
];

function Reports() {
  return (
    <div className="reports-page">

      <Sidebar />

      <div className="reports-wrapper">

        <Navbar />

        <div className="reports-header">
          <h1>📄 Mission Reports</h1>
          <p>Generate, download and manage AI-generated mission reports.</p>
        </div>

        <section className="report-generator-section">
          <ReportGenerator />
        </section>

        <section className="report-charts">
          <Charts />
        </section>

        <section className="report-history">

          <h2>Mission Report History</h2>

          <table>

            <thead>
              <tr>
                <th>Report ID</th>
                <th>Mission</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.id}</td>
                  <td>{report.mission}</td>
                  <td>{report.date}</td>
                  <td>{report.status}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </section>

        <section className="report-notification">
          <Notification />
        </section>

        <Footer />

      </div>

    </div>
  );
}

export default Reports;