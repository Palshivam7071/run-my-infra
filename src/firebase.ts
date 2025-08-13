// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD9mtRc3-W2VjSU_3vzgpMEDHs5hb9k94w",
  authDomain: "runmyinfra-e7803.firebaseapp.com",
  projectId: "runmyinfra-e7803",
  storageBucket: "runmyinfra-e7803.firebasestorage.app",
  messagingSenderId: "909153689278",
  appId: "1:909153689278:web:3e02afddb712bd895b48ef",
  measurementId: "G-V82XKMWKS0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Export auth and providers
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
