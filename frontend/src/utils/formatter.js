export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString();
};

export const formatPercentage = (value) => {
  return `${Number(value).toFixed(1)}%`;
};

export const formatTemperature = (value) => {
  return `${value} °C`;
};

export const formatBattery = (value) => {
  return `${value}%`;
};

export const formatFuel = (value) => {
  return `${value}%`;
};

export const formatSignal = (value) => {
  return `${value}%`;
};