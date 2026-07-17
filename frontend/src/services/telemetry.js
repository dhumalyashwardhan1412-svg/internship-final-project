import api from "./api";

export const getTelemetry = async () => {
  const response = await api.get("/telemetry");
  return response.data;
};

export const getSatelliteHealth = async () => {
  const response = await api.get("/telemetry/health");
  return response.data;
};

export const getAlerts = async () => {
  const response = await api.get("/alerts");
  return response.data;
};