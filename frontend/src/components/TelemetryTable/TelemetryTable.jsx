import "./TelemetryTable.css";

const telemetryData = [
  {
    id: "SAT-001",
    battery: "96%",
    temperature: "27°C",
    signal: "Strong",
    altitude: "550 km",
    velocity: "7.66 km/s",
    status: "Healthy",
  },
  {
    id: "SAT-002",
    battery: "88%",
    temperature: "31°C",
    signal: "Good",
    altitude: "620 km",
    velocity: "7.72 km/s",
    status: "Warning",
  },
  {
    id: "SAT-003",
    battery: "72%",
    temperature: "35°C",
    signal: "Weak",
    altitude: "700 km",
    velocity: "7.81 km/s",
    status: "Critical",
  },
  {
    id: "SAT-004",
    battery: "91%",
    temperature: "26°C",
    signal: "Strong",
    altitude: "480 km",
    velocity: "7.59 km/s",
    status: "Healthy",
  },
];

function TelemetryTable() {
  return (
    <div className="telemetry-table">

      <div className="table-header">
        <h2>Live Telemetry</h2>
        <button>Refresh</button>
      </div>

      <table>

        <thead>

          <tr>
            <th>Satellite</th>
            <th>Battery</th>
            <th>Temp</th>
            <th>Signal</th>
            <th>Altitude</th>
            <th>Velocity</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {telemetryData.map((item) => (

            <tr key={item.id}>

              <td>{item.id}</td>
              <td>{item.battery}</td>
              <td>{item.temperature}</td>
              <td>{item.signal}</td>
              <td>{item.altitude}</td>
              <td>{item.velocity}</td>

              <td>
                <span
                  className={`status ${item.status.toLowerCase()}`}
                >
                  {item.status}
                </span>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default TelemetryTable;