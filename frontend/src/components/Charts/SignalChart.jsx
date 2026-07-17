import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { satellite: "SAT-1", signal: 98 },
  { satellite: "SAT-2", signal: 91 },
  { satellite: "SAT-3", signal: 84 },
  { satellite: "SAT-4", signal: 95 },
  { satellite: "SAT-5", signal: 88 },
];

function SignalChart() {
  return (
    <div className="chart-card">

      <h3>Signal Strength</h3>

      <ResponsiveContainer width="100%" height={250}>

        <BarChart data={data}>

          <XAxis dataKey="satellite" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="signal"
            fill="#38bdf8"
            radius={[6, 6, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default SignalChart;