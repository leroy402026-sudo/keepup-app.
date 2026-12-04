importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCEzoiXt2B4Ss0iUNciWjTNuZvHynzNrwg",
  authDomain: "keepup-b6c2d.firebaseapp.com",
  projectId: "keepup-b6c2d",
  storageBucket: "keepup-b6c2d.firebasestorage.app",
  messagingSenderId: "216121795279",
  appId: "1:216121795279:web:91d131ef274d5188c84dba",
  measurementId: "G-17M2XKHMHS"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title || "KeepUp reminder";
  const options = {
    body: payload.notification?.body || "You have a reminder.",
    icon: "./icons/icon-192.png",
    data: { url: "./" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = event.notification.data?.url || "./";
  event.waitUntil(clients.openWindow(target));
});
