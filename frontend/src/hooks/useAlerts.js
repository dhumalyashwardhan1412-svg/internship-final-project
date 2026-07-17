import { useState } from "react";

function useAlerts() {

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "warning",
      message: "Battery level is decreasing.",
    },
    {
      id: 2,
      type: "success",
      message: "Orbit synchronized successfully.",
    },
  ]);

  const addAlert = (alert) => {
    setAlerts((prev) => [...prev, alert]);
  };

  const removeAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return {
    alerts,
    addAlert,
    removeAlert,
  };
}

export default useAlerts;