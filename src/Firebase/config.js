import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCjfXBUAlM6oEoqfbwuNFHuq3L4LMy7QLU",
  authDomain: "dbproject-7bb8c.firebaseapp.com",
  projectId: "dbproject-7bb8c",
  storageBucket: "dbproject-7bb8c.firebasestorage.app",
  messagingSenderId: "673113706717",
  appId: "1:673113706717:web:bb388e5b74682e608d4b34"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);