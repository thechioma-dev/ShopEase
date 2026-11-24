// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDg6PKOoAaJkXSJPNObTkYIJ_1SaK_Fy3Q",
  authDomain: "shopease-ecommerce-f483e.firebaseapp.com",
  projectId: "shopease-ecommerce-f483e",
  storageBucket: "shopease-ecommerce-f483e.firebasestorage.app",
  messagingSenderId: "882765801099",
  appId: "1:882765801099:web:478cf3e696b43ad0ab168e",
  measurementId: "G-TDXXYDYJ91",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, auth, analytics };
