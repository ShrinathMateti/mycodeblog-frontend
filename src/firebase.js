// firebase.js

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // <-- import GoogleAuthProvider

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0KBekrcxg06lu_YD2vEcD_nmCy2leZtY",
  authDomain: "mycodeblog-71c9e.firebaseapp.com",
  projectId: "mycodeblog-71c9e",
  storageBucket: "mycodeblog-71c9e.appspot.com",
  messagingSenderId: "881906117090",
  appId: "1:881906117090:web:3046bfe1ae9198bb59f1bb",
  measurementId: "G-068P3QSK23",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

// **Google Auth Provider**
const googleProvider = new GoogleAuthProvider();

// Export everything
export { app, analytics, db, auth, googleProvider };
