import api from "./api";

export const getISSLocation = async () => {
  const response = await api.get("/nasa/iss");
  return response.data;
};

export const getAPOD = async () => {
  const response = await api.get("/nasa/apod");
  return response.data;
};

export const getSatellites = async () => {
  const response = await api.get("/satellites");
  return response.data;
};