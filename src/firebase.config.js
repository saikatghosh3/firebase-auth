import { initializeApp } from "firebase/app";
import { getAuth,
  GoogleAuthProvider, 
  GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-I3iqhphX8ARCQgu0QakglZNlGP7MCUg",
  authDomain: "react-auth-system-d272e.firebaseapp.com",
  projectId: "react-auth-system-d272e",
  storageBucket: "react-auth-system-d272e.firebasestorage.app",
  messagingSenderId: "889485992617",
  appId: "1:889485992617:web:bd95d8dad31a0e05643fb8",
  measurementId: "G-5GF7M5K8MK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();