import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, collection } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAccdr-XEmhji6PjjZxL_Woxl22rMqUG6s",
  authDomain: "daystar-gallery-status.firebaseapp.com",
  projectId: "daystar-gallery-status",
  storageBucket: "daystar-gallery-status.firebasestorage.app",
  messagingSenderId: "1029153640969",
  appId: "1:1029153640969:web:ccf9e5632107131f7dded8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, collection, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged };
