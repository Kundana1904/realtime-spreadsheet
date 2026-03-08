import { initializeApp } from "firebase/app";
import { getFirestore }  from "firebase/firestore";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
const firebaseConfig={
  apiKey: "AIzaSyDIJKBDMdvfkQT5PVjKbQot0rFcAZdtreI",
  authDomain: "realtime-sheet-62052.firebaseapp.com",
  projectId: "realtime-sheet-62052",
  storageBucket: "realtime-sheet-62052.firebasestorage.app",
  messagingSenderId: "1000656785772",
  appId: "1:1000656785772:web:e1cd748e11e4f72cf4e349",
  measurementId: "G-HJQ01M2YGE"
};
const app=initializeApp(firebaseConfig);
export const db=getFirestore(app);
export const auth=getAuth(app);
export const provider=new GoogleAuthProvider();