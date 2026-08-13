import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDKwtjw9gVcLXigThwt3Bhw7YKZYMYNsN4",
  authDomain: "hakim-wedding-rsvp.firebaseapp.com",
  projectId: "hakim-wedding-rsvp",
  storageBucket: "hakim-wedding-rsvp.firebasestorage.app",
  messagingSenderId: "71692617743",
  appId: "1:71692617743:web:a9af34d28ac2feac897b7a",
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

// The admin screen accepts the requested short username and maps it to this Auth account.
export const ADMIN_EMAIL = "hakim@hakim-wedding-rsvp.firebaseapp.com";
