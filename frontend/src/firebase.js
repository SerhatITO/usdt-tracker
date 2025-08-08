// src/firebase.js
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBlOilqHBAtByTVFAMi5_FmUdp34wM7mCE",
  authDomain: "usdt-tracker-18442.firebaseapp.com",
  projectId: "usdt-tracker-18442",
  storageBucket: "usdt-tracker-18442.firebasestorage.app",
  messagingSenderId: "767701105532",
  appId: "1:767701105532:web:fea84c9bae21a4106682f9",
  measurementId: "G-XL9YST8H56"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
