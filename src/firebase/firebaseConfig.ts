import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyXXXX",
  authDomain: "demolisting-1cc43.firebaseapp.com",
  projectId: "demolisting-1cc43",
  storageBucket: "demolisting-1cc43.appspot.com",
  messagingSenderId: "651679532325",
  appId: "1:651679532325:web:XXXXX",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);