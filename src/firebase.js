import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB5UuXxSGj8zEYM-EDqAXdsUKeglK3c7Cg",
  authDomain: "auditoria-system.firebaseapp.com",
  projectId: "auditoria-system",
  storageBucket: "auditoria-system.firebasestorage.app",
  messagingSenderId: "672099681838",
  appId: "1:672099681838:web:886cbae35bcd5c3d0bc1bf",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
