import React, { createContext, useContext, useEffect, useState } from "react";
import { getSession, setSession, clearSession } from "../utils/session";

type AuthContextType = {
  token: string | null;
  username: string | null;
  login: (username: string, token: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const s = getSession();
    setToken(s.token);
    setUsername(s.username);
  }, []);

  const login = (user: string, token: string) => {
    setSession({ username: user, token });
    setToken(token);
    setUsername(user);
  };

  const logout = () => {
    clearSession();
    setToken(null);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ token, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("Something went wrong with AuthContext");
  return ctx;
}
