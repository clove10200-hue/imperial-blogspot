import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_KEY_HERE",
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