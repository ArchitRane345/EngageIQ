import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC_rw15_PNtjhJ5sUru2utuHtKUB7p33kc",
  authDomain: "engageiq-94e86.firebaseapp.com",
  projectId: "engageiq-94e86",
  storageBucket: "engageiq-94e86.firebasestorage.app",
  messagingSenderId: "480712688044",
  appId: "1:480712688044:web:428bb92963d2acc6af3a09",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
