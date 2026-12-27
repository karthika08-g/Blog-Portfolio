
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0pw7X92oxeFpwdkj3ewmW7SadQGcMl0w",
  authDomain: "blog-portfolio-123c9.firebaseapp.com",
  projectId: "blog-portfolio-123c9",
  storageBucket: "blog-portfolio-123c9.firebasestorage.app",
  messagingSenderId: "177227180509",
  appId: "1:177227180509:web:2eac7ae1b3d0d4a112ee34"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
