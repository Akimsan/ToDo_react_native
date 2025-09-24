// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyArr9SY0LEXXileV9oVyJPSPE533o9GhQQ",
  authDomain: "todo-firebase-app-4a5f5.firebaseapp.com",
  projectId: "todo-firebase-app-4a5f5",
  storageBucket: "todo-firebase-app-4a5f5.firebasestorage.app",
  messagingSenderId: "607034857066",
  appId: "1:607034857066:web:c1b5f55a9c3a90d0391c13"

};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
