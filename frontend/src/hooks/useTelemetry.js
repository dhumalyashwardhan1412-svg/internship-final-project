import { useEffect, useState } from "react";

function useTelemetry() {

  const [telemetry, setTelemetry] = useState({
    battery: 98,
    fuel: 82,
    temperature: 28,
    signal: 100,
  });

  useEffect(() => {

    const interval = setInterval(() => {

      setTelemetry((prev) => ({
        battery: Math.max(prev.battery - 0.1, 0),
        fuel: Math.max(prev.fuel - 0.05, 0),
        temperature: 25 + Math.random() * 10,
        signal: 90 + Math.random() * 10,
      }));

    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return telemetry;
}

export default useTelemetry;