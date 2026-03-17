// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: "genrate-video.firebaseapp.com",
    projectId: "genrate-video",
    storageBucket: "genrate-video.firebasestorage.app",
    messagingSenderId: "564180136434",
    appId: "1:564180136434:web:4c3f9f135d1207f89dfb6b",
    measurementId: "G-N51X9HNYF5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);