// Firebase SDK'ları yükle
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-messaging-compat.js");

// Firebase config
firebase.initializeApp({
  apiKey: "AIzaSyBlOilqHBAtByTVFAMi5_FmUdp34wM7mCE",
  authDomain: "usdt-tracker-18442.firebaseapp.com",
  projectId: "usdt-tracker-18442",
  storageBucket: "usdt-tracker-18442.appspot.com",
  messagingSenderId: "767701105532",
  appId: "1:767701105532:web:fea84c9bae21a4106682f9",
  measurementId: "G-XL9YST8H56"
});

const messaging = firebase.messaging();

// Arka plan mesaj yakalama
messaging.onBackgroundMessage(function (payload) {
  console.log("📩 [FCM] Arka plan mesaj alındı:", payload);

  const options = {
    body: payload.notification?.body || "",
    icon: "/icon.png",
    badge: "/badge-icon.png",
    image: "/big-image.jpg", // İsteğe bağlı büyük görsel
    vibrate: [200, 100, 200],
    actions: [
      { action: "open", title: "🔗 Transferi Gör" },
      { action: "dismiss", title: "❌ Kapat" }
    ],
    data: { url: "https://etherscan.io/tx/" + (payload.data?.hash || "") }
  };

  self.registration.showNotification(
    payload.notification?.title || "Bildirim",
    options
  );
});

// Tarayıcı push event listener
self.addEventListener("push", function (event) {
  if (event.data) {
    const payload = event.data.json();
    console.log("📩 [Push Event] Mesaj alındı:", payload);

    const options = {
      body: payload.notification?.body || "",
      icon: "/icon.png",
      badge: "/badge-icon.png",
      image: "/big-image.jpg",
      vibrate: [200, 100, 200],
      actions: [
        { action: "open", title: "🔗 Transferi Gör" },
        { action: "dismiss", title: "❌ Kapat" }
      ],
      data: { url: "https://etherscan.io/tx/" + (payload.data?.hash || "") }
    };

    event.waitUntil(
      self.registration.showNotification(
        payload.notification?.title || "Bildirim",
        options
      )
    );
  }
});

// Bildirime tıklanınca yönlendirme
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  if (event.action === "open") {
    event.waitUntil(clients.openWindow(event.notification.data.url));
  }
});
