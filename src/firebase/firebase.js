// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2aPxL-DbmKeJUk1bO85lRBvuusJHxrGE",
  authDomain: "codecompgen.firebaseapp.com",
  projectId: "codecompgen",
  storageBucket: "codecompgen.firebasestorage.app",
  messagingSenderId: "922097100613",
  appId: "1:922097100613:web:b4ca610b500f26ef58802c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);