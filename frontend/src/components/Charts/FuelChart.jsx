import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Fuel Used", value: 26 },
  { name: "Remaining", value: 74 },
];

const COLORS = ["#ef4444", "#3b82f6"];

function FuelChart() {
  return (
    <div className="chart-card">

      <h3>Fuel Status</h3>

      <ResponsiveContainer width="100%" height={250}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={80}
          >

            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}

          </Pie>

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default FuelChart;