import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, clearToken, getToken, setToken } from "../api/client.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem("campus_user");
    return cached ? JSON.parse(cached) : null;
  });
  const [loading, setLoading] = useState(Boolean(getToken()));

  useEffect(() => {
    if (!getToken()) return;
    // Rehydrate the session on refresh and clear stale tokens automatically.
    api("/api/auth/me")
      .then(({ user: currentUser }) => {
        setUser(currentUser);
        localStorage.setItem("campus_user", JSON.stringify(currentUser));
      })
      .catch(() => {
        clearToken();
        localStorage.removeItem("campus_user");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function authenticate(mode, payload) {
    const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
    const data = await api(endpoint, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("campus_user", JSON.stringify(data.user));
  }

  function logout() {
    clearToken();
    localStorage.removeItem("campus_user");
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, loading, isAuthenticated: Boolean(user), authenticate, logout }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
