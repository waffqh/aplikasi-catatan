import React from "react";
import { getUserLogged } from "../utils/network-data";

const AuthContext = React.createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = React.useState(() => {
    return localStorage.getItem("accessToken") || null;
  });

  const [user, setUser] = React.useState(null);

  async function login({ accessToken }) {
    localStorage.setItem("accessToken", accessToken);
    setToken(accessToken);

    const res = await getUserLogged();
    setUser(res.Data);

    React.useEffect(() => {
      const token = localStorage.getItem("accessToken");

      if (token) {
        getUserLogged().then((res) => {
          setUser(res.data);
        });
      }
    }, []);
  }

  function logout() {
    localStorage.removeItem("accessToken");
    setToken(null);
    setUser(null);
  }

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
