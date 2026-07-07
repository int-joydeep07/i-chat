/* ============================================================
   firebase.js
   Firebase initialization + shared database/auth references.
   ------------------------------------------------------------
   Replace the firebaseConfig values below with your own project
   credentials from the Firebase console:
   https://console.firebase.google.com/  →  Project settings → SDK setup
   ============================================================ */

// TODO: replace with your real Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyCWhgz8d3TkSZqSbsGGb7ZJlKOMseZnHyM",
  authDomain: "inta-43054.firebaseapp.com",
  databaseURL: "https://inta-43054-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "inta-43054",
  storageBucket: "inta-43054.firebasestorage.app",
  messagingSenderId: "762653214468",
  appId: "1:762653214468:web:83d689311d890e0dd93251",
  measurementId: "G-QV4N2LQN6S"
};

// Initialize Firebase (compat SDK is loaded via <script> tags in the HTML files)
firebase.initializeApp(firebaseConfig);

// Shared references used across every module
const db = firebase.database();
const auth = firebase.auth();

/* ------------------------------------------------------------
   Database path helpers
   Keeping every path in one place avoids typos and makes the
   schema easy to change later.
   ------------------------------------------------------------ */
const DB = {
  users: () => db.ref("users"),
  user: (id) => db.ref(`users/${id}`),

  friends: (id) => db.ref(`friends/${id}`),
  friendEntry: (id, friendId) => db.ref(`friends/${id}/${friendId}`),

  chatId: (a, b) => [a, b].sort().join("_"),
  messages: (chatId) => db.ref(`messages/${chatId}`),
  message: (chatId, messageId) => db.ref(`messages/${chatId}/${messageId}`),

  chatMeta: (id) => db.ref(`chatMeta/${id}`), // per-user chat list cache (last msg, unread count)
  chatMetaEntry: (id, otherId) => db.ref(`chatMeta/${id}/${otherId}`),

  typing: (chatId) => db.ref(`system/typing/${chatId}`),
  presence: (id) => db.ref(`users/${id}`),

  idCounter: () => db.ref("system/idCounter"),
  usedIds: () => db.ref("system/usedIds")
};
