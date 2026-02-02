import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAgpXHGS116i29S8SLa2LBwlKa8K4tQK2k",
  authDomain: "pala-inc.firebaseapp.com",
  databaseURL: "https://pala-inc-default-rtdb.firebaseio.com",
  projectId: "pala-inc",
  storageBucket: "pala-inc.firebasestorage.app",
  messagingSenderId: "668521561296",
  appId: "1:668521561296:web:f45b28087635d7700b32d5",
  measurementId: "G-BBCKYQB924"
};

// Initialize Firebase
let app;
try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
} catch (error) {
  console.error("Firebase initialization error:", error);
  throw error;
}

const auth = getAuth(app);

// Initialize analytics only in browser environment
let analytics;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
  } catch (error) {
    console.warn("Analytics initialization failed:", error);
  }
}

// Enable offline persistence
const db = getApps().length === 0
  ? initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    })
  })
  : getFirestore(app);

export { auth, db, analytics };
