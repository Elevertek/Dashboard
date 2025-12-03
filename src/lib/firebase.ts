// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAA909sjHXSqxkRZhCbKrUyak-Pl-g1T4k",
    authDomain: "elevertek.firebaseapp.com",
    projectId: "elevertek",
    storageBucket: "elevertek.firebasestorage.app",
    messagingSenderId: "657565254336",
    appId: "1:657565254336:web:78ef46f8ccc3873fe76325",
    measurementId: "G-SSSDKB6H4R",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };
