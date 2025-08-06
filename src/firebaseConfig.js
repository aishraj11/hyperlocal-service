import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCXJL6OGjFI-asmpPvW5U0TUS1XVIciRcs",
  authDomain: "hyperlocaloserviceconnector-2.firebaseapp.com",
  projectId: "hyperlocaloserviceconnector-2",
  storageBucket: "hyperlocaloserviceconnector-2.firebasestorage.app",
  messagingSenderId: "1012582934248",
  appId: "1:1012582934248:web:24d12ccedfd158ca168b5d",
  measurementId: "G-9MPD9ZHSN5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
