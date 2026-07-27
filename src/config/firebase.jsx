// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // ✅ this was missing
import { getAuth } from "firebase/auth";           // add if you use auth later
import { getStorage } from "firebase/storage";     // add if you use storage later

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtU7wwWowf1unGVnz5unMwpAyZXB8u4xY",
  authDomain: "project-e-commerce-c5c5a.firebaseapp.com",
  projectId: "project-e-commerce-c5c5a",
  storageBucket: "project-e-commerce-c5c5a.firebasestorage.app",
  messagingSenderId: "1060440393446",
  appId: "1:1060440393446:web:ba425b78f5ea70ea36dd27",
  measurementId: "G-V8J1PRGKTB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;