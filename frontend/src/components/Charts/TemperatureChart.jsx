import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { t: "08", temp: 24 },
  { t: "09", temp: 26 },
  { t: "10", temp: 28 },
  { t: "11", temp: 30 },
  { t: "12", temp: 29 },
];

function TemperatureChart() {
  return (
    <div className="chart-card">

      <h3>Temperature</h3>

      <ResponsiveContainer width="100%" height={250}>

        <AreaChart data={data}>

          <XAxis dataKey="t"/>

          <YAxis/>

          <Tooltip/>

          <Area
            dataKey="temp"
            fill="#f97316"
            stroke="#f97316"
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}

export default TemperatureChart;