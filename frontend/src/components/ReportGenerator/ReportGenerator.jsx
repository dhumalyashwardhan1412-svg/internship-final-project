import "./ReportGenerator.css";
import {
  FaFilePdf,
  FaDownload,
  FaEnvelope,
  FaPrint,
  FaCheckCircle,
} from "react-icons/fa";

function ReportGenerator() {
  return (
    <div className="report-generator">

      <div className="report-header">
        <h2>Mission Report</h2>

        <span className="status">
          <FaCheckCircle />
          Ready
        </span>
      </div>

      <div className="report-preview">

        <h3>Mission Summary</h3>

        <p>
          Mission completed successfully. All spacecraft systems are
          functioning within operational limits.
        </p>

        <div className="report-stats">

          <div className="stat-card">
            <h4>Health</h4>
            <span>97%</span>
          </div>

          <div className="stat-card">
            <h4>Battery</h4>
            <span>96%</span>
          </div>

          <div className="stat-card">
            <h4>Fuel</h4>
            <span>74%</span>
          </div>

          <div className="stat-card">
            <h4>Signal</h4>
            <span>Strong</span>
          </div>

        </div>

      </div>

      <div className="report-actions">

        <button className="pdf-btn">
          <FaFilePdf />
          Generate PDF
        </button>

        <button>
          <FaDownload />
          Download
        </button>

        <button>
          <FaEnvelope />
          Email
        </button>

        <button>
          <FaPrint />
          Print
        </button>

      </div>

    </div>
  );
}

export default ReportGenerator;