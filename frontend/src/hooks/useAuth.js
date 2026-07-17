import { useState } from "react";

function useAuth() {
  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };
}

export default useAuth;