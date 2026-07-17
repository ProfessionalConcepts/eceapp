import React, { createContext, useContext, useState } from "react";
import { registerStudent, signInUser } from "../lib/api";

const AuthContext = createContext({
  user: null,
  signIn: async () => {},
  register: async () => {},
  signOut: () => {}
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const signIn = async (registrationNumber, password) => {
    const signedIn = await signInUser(registrationNumber, password);
    setUser(signedIn);
    return signedIn;
  };

  const register = async (account) => {
    const newUser = await registerStudent(account);
    return newUser;
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, register, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
