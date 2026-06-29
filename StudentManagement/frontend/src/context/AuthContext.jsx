import { createContext, useContext, useEffect, useState } from "react";
import { loginRequest, registerRequest, fetchProfile } from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("sms_token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function hydrate() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { user: profile } = await fetchProfile(token);
        setUser(profile);
      } catch {
        localStorage.removeItem("sms_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    hydrate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function login(email, password) {
    const { token: newToken, user: newUser } = await loginRequest(email, password);
    localStorage.setItem("sms_token", newToken);
    setToken(newToken);
    setUser(newUser);
    return newUser;
  }

  async function register(name, email, password, role) {
    const { token: newToken, user: newUser } = await registerRequest(name, email, password, role);
    localStorage.setItem("sms_token", newToken);
    setToken(newToken);
    setUser(newUser);
    return newUser;
  }

  function logout() {
    localStorage.removeItem("sms_token");
    setToken(null);
    setUser(null);
  }

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    loading,
    login,
    register,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
