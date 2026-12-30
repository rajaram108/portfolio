// ==========================================================================
// FIREBASE CONFIGURATION — Realtime Database (Modular Web SDK via CDN)
// Project: portfolio-a2027
// ==========================================================================
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js';
import {
  getDatabase,
  ref,
  get,
  set,
  push,
  remove,
  onValue,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';

const firebaseConfig = {
  apiKey: 'AIzaSyClMPKx-TSLn-v2c_kSRAryVUtD5KEFkUk',
  authDomain: 'portfolio-a2027.firebaseapp.com',
  databaseURL: 'https://portfolio-a2027-default-rtdb.firebaseio.com',
  projectId: 'portfolio-a2027',
  storageBucket: 'portfolio-a2027.firebasestorage.app',
  messagingSenderId: '670606843598',
  appId: '1:670606843598:web:3b84fd5fc42c6a6925ba9f',
  measurementId: 'G-NMKJL7FTBB'
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);

export let analytics = null;
isSupported()
  .then(supported => {
    if (supported) analytics = getAnalytics(app);
  })
  .catch(() => {});

// Realtime Database path for the portfolio data
const PORTFOLIO_REF = () => ref(db, 'site/portfolio');

export async function loadPortfolioData() {
  const snap = await get(PORTFOLIO_REF());
  return snap.exists() ? snap.val() : null;
}

export async function savePortfolioData(data) {
  await set(PORTFOLIO_REF(), {
    ...data,
    updatedAt: serverTimestamp()
  });
}

export function listenPortfolioData(callback) {
  return onValue(
    PORTFOLIO_REF(),
    snap => {
      if (snap.exists()) callback(snap.val());
    },
    err => {
      console.warn('Portfolio live sync skipped:', err?.message || err);
    }
  );
}

// Contact form messages CRUD (Realtime Database "messages" node)
export async function saveContactMessage({ name, email, message }) {
  const msgRef = push(ref(db, 'messages'));
  await set(msgRef, {
    name,
    email,
    message,
    createdAt: serverTimestamp()
  });
  return msgRef.key;
}

export async function listContactMessages() {
  const snap = await get(ref(db, 'messages'));
  if (!snap.exists()) return [];
  const val = snap.val();
  return Object.entries(val)
    .map(([id, item]) => ({ id, ...(item || {}) }))
    .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
}

export async function deleteContactMessage(id) {
  await remove(ref(db, `messages/${id}`));
}

// Auth helpers for Admin Panel
export { signInWithEmailAndPassword, signOut, onAuthStateChanged };

// Expose helpers cleanly for non-module script.js
window.firebaseApp = app;
window.firebaseDB = db;
window.saveContactMessage = saveContactMessage;
window.loadPortfolioData = loadPortfolioData;
window.listenPortfolioData = listenPortfolioData;
