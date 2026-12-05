import { createContext, useContext, useEffect, useState } from "react";
import { fetchMeApi, loginApi, registerApi } from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("learnflow_token");
    if (!token) {
      setLoading(false);
      return;
    }

    fetchMeApi()
      .then((currentUser) => setUser(currentUser))
      .catch(() => localStorage.removeItem("learnflow_token"))
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const data = await loginApi(credentials);
    localStorage.setItem("learnflow_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (formData) => {
    const data = await registerApi(formData);
    localStorage.setItem("learnflow_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("learnflow_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
