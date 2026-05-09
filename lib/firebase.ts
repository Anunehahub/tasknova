import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBBnTvYaVonfUprkZ0tfpG0lx_BwAJTCvE",
  authDomain: "tasknova-4b140.firebaseapp.com",
  projectId: "tasknova-4b140",
  storageBucket: "tasknova-4b140.firebasestorage.app",
  messagingSenderId: "882579759000",
  appId: "1:882579759000:web:dfc3b4e066c2b0892795ed",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);