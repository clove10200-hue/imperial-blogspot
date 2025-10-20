// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdDOAL6fpp_zgfa77tDxc5K15abaMNKCY",
  authDomain: "fir-app-chris-aiden-leo.firebaseapp.com",
  projectId: "fir-app-chris-aiden-leo",
  storageBucket: "fir-app-chris-aiden-leo.firebasestorage.app",
  messagingSenderId: "483680229511",
  appId: "1:483680229511:web:da3865eb2d3cc2d4098022"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);