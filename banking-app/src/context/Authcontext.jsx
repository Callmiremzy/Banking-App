import {
  createContext,
  useContext,
  useState,
} from "react";

import { users } from "../data/users";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  const login = (email, password) => {
    const user = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!user) {
      throw new Error(
        "Invalid email or password"
      );
    }

    setCurrentUser(user);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );
  };

  const logout = () => {
    setCurrentUser(null);

    localStorage.removeItem(
      "currentUser"
    );
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}