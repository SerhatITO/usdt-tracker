import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

// 🔹 Firebase config'ini buraya kendi projenin gerçek değerleri ile ekle
const firebaseConfig = {
  apiKey: "AIzaSyBlOilqHBAtByTVFAMi5_FmUdp34wM7mCE",
  authDomain: "usdt-tracker-18442.firebaseapp.com",
  projectId: "usdt-tracker-18442",
  storageBucket: "usdt-tracker-18442.firebasestorage.app",
  messagingSenderId: "767701105532",
  appId: "1:767701105532:web:fea84c9bae21a4106682f9",
  measurementId: "G-XL9YST8H56"
};

// 🔹 Firebase başlat
const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// 🔹 Token alma fonksiyonu
export const requestForToken = async () => {
  try {
    // Service Worker'ı kaydet (firebase-messaging-sw.js public klasöründe olmalı)
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.register('/firebase-messaging-sw.js');
      console.log("✅ Service Worker kaydedildi");
    }

    const currentToken = await getToken(messaging, {
      vapidKey: "BBeXX0fr8yA7Rk8XqfHhPwXIL4XQKvEzKqkaFcSkNETtAALDQFlVnaH2QHF4cz7zJn-k3nUpe2_U-CkqY0WcA-o"
    });

    if (currentToken) {
      console.log("✅ FCM Token:", currentToken);
      await fetch("http://localhost:4000/save-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: currentToken }),
      });
      return currentToken;
    } else {
      console.warn("❌ Token alınamadı, izin verilmemiş olabilir.");
      return null;
    }
  } catch (err) {
    console.error("⚠️ Token alma hatası:", err);
    return null;
  }
};

// 🔹 Push mesajlarını dinleme
export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
