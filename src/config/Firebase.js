// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth , GoogleAuthProvider} from "firebase/auth"
import {getFirestore} from "firebase/firestore"
import {getStorage} from "firebase/storage"
const firebaseConfig = {
  apiKey: "AIzaSyB2SAm_h0ffx5AnI81UNuTHZaqW7j4APYg",
  authDomain: "fire-base-6cf97.firebaseapp.com",
  projectId: "fire-base-6cf97",
  storageBucket: "fire-base-6cf97.firebasestorage.app",
  messagingSenderId: "818149135692",
  appId: "1:818149135692:web:7111e7ecdc0a63a1092be9",
  measurementId: "G-D2EEC9520Q"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app)
export const storage = getStorage(app)
