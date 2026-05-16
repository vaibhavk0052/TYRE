import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB-v1R4Gu4-EeiuSYkh1S5g6evy4_nNT8c",
  authDomain: "vehicle-sarthi.firebaseapp.com",
  databaseURL: "https://vehicle-sarthi-default-rtdb.firebaseio.com",
  projectId: "vehicle-sarthi",
  storageBucket: "vehicle-sarthi.firebasestorage.app",
  messagingSenderId: "131782224427",
  appId: "1:131782224427:web:3feb5babd1cdd9f994d86e",
  measurementId: "G-H5K11LKRGS"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
