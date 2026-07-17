import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

const data = [
  { subject: "Altitude", value: 95 },
  { subject: "Velocity", value: 90 },
  { subject: "Fuel", value: 74 },
  { subject: "Battery", value: 96 },
  { subject: "Signal", value: 92 },
  { subject: "Health", value: 97 },
];

function OrbitChart() {
  return (
    <div className="chart-card">

      <h3>Mission Performance</h3>

      <ResponsiveContainer width="100%" height={280}>

        <RadarChart data={data}>

          <PolarGrid />

          <PolarAngleAxis dataKey="subject" />

          <PolarRadiusAxis />

          <Radar
            dataKey="value"
            stroke="#22c55e"
            fill="#22c55e"
            fillOpacity={0.4}
          />

        </RadarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default OrbitChart;