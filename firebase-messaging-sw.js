// Service worker des rappels DDD (ne pas renommer ce fichier)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyBX319oDFyLHgj6PjKSR8sHlBd68tTcZwY",
  authDomain: "ddd-2026-8a4a3.firebaseapp.com",
  projectId: "ddd-2026-8a4a3",
  storageBucket: "ddd-2026-8a4a3.firebasestorage.app",
  messagingSenderId: "705682166780",
  appId: "1:705682166780:web:4e3672a1aa3170aeba9879"
});
firebase.messaging();
