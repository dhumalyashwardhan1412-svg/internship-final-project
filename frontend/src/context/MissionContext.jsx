import { createContext, useContext, useState } from "react";

const MissionContext = createContext();

export function MissionProvider({ children }) {

  const [mission, setMission] = useState({
    name: "Apollo-X",
    satellite: "SAT-001",
    status: "Active",
    orbit: "Low Earth Orbit",
    battery: 98,
    fuel: 87,
    signal: 100,
  });

  const updateMission = (data) => {
    setMission((prev) => ({
      ...prev,
      ...data,
    }));
  };

  return (
    <MissionContext.Provider
      value={{
        mission,
        updateMission,
      }}
    >
      {children}
    </MissionContext.Provider>
  );
}

export const useMission = () =>
  useContext(MissionContext);

export default MissionContext;