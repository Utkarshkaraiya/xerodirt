import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";
import {
  app as firebaseApp,
  db as firestoreDb,
  getClientAuth as getFirebaseClientAuth,
} from "../../../lib/firebase";

export const app = firebaseApp as FirebaseApp;
export const db = firestoreDb as Firestore;

export function getClientAuth(): Auth {
  return getFirebaseClientAuth() as Auth;
}
