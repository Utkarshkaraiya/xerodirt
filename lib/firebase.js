// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCnhqNv-4maN-xgh6L11Banu3e33vOjQRM",
    authDomain: "xerodirt-472ee.firebaseapp.com",
    projectId: "xerodirt-472ee",
    storageBucket: "xerodirt-472ee.firebasestorage.app",
    messagingSenderId: "565317365687",
    appId: "1:565317365687:web:5aa7d7e20e92ccfd618232",
    measurementId: "G-MDD43C10D4"
};

// Initialize Firebase safely for Next.js SSR & hot reload
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = typeof window !== "undefined" ? getAuth(app) : null;

export function getClientAuth() {
    if (typeof window === "undefined") {
        throw new Error("Firebase Auth is only available in the browser.");
    }
    return getAuth(app);
}