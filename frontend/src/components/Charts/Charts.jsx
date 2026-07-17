import "./Charts.css";

import BatteryChart from "./BatteryChart";
import FuelChart from "./FuelChart";
import TemperatureChart from "./TemperatureChart";
import SignalChart from "./SignalChart";
import OrbitChart from "./OrbitChart";

function Charts() {
  return (
    <div className="charts-container">

      <BatteryChart />

      <FuelChart />

      <TemperatureChart />

      <SignalChart />

      <OrbitChart />

    </div>
  );
}

export default Charts;