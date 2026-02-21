import { createContext, useContext, useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from "firebase/auth";

import { auth, googleProvider, githubProvider } from "../firebase.config";
import { showSuccess, showError } from "../utils/toast";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //  Email Login code 
  const login = async (email, password, remember) => {
    try {
      await setPersistence(
        auth,
        remember ? browserLocalPersistence : browserSessionPersistence
      );

      const result = await signInWithEmailAndPassword(auth, email, password);
      showSuccess("Login Successful!");
      return result;
    } catch (error) {
      showError("Invalid email or password");
      throw error;
    }
  };

  //  Google Login
  const googleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      showSuccess("Google Login Successful!");
      return result;
    } catch (error) {
      showError(error.message);
      throw error;
    }
  };

  //  GitHub Login code 
  const githubLogin = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      showSuccess("GitHub Login Successful!");
      return result;
    } catch (error) {
      showError(error.message);
      throw error;
    }
  };

  //  Logout code 
  const logout = async () => {
    try {
      await signOut(auth);
      showSuccess("Logged out successfully!");
    } catch (error) {
      showError("Logout failed!");
    }
  };

  //  Auth Observer code
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, login, googleLogin, githubLogin, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  return useContext(AuthContext);
};