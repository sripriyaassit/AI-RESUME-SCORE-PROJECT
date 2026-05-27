
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyBoQIL5Y0h2UrH4s-vmGziwgz27JSksVyU",
  authDomain: "mernai-1a259.firebaseapp.com",
  projectId: "mernai-1a259",
  storageBucket: "mernai-1a259.firebasestorage.app",
  messagingSenderId: "584164373433",
  appId: "1:584164373433:web:1586f9fdd4ccb88d2ebc68",
  measurementId: "G-82GKY1WLZ2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app);
export const provider=new GoogleAuthProvider();


