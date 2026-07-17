import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "08:00", battery: 100 },
  { time: "09:00", battery: 99 },
  { time: "10:00", battery: 98 },
  { time: "11:00", battery: 97 },
  { time: "12:00", battery: 96 },
];

function BatteryChart() {
  return (
    <div className="chart-card">

      <h3>Battery Level</h3>

      <ResponsiveContainer width="100%" height={250}>

        <LineChart data={data}>

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="battery"
            stroke="#22c55e"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default BatteryChart;