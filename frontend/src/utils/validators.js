export const validateEmail = (email) => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value !== "";
};

export const validateMissionName = (name) => {
  return name.length >= 3;
};

export const validateNumber = (value) => {
  return !isNaN(value);
};