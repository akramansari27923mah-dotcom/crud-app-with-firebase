
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCZBevjixKw3oe4RnC7MXSIVKqsBNNu28c",
  authDomain: "fir-crud-e0079.firebaseapp.com",
  projectId: "fir-crud-e0079",
  storageBucket: "fir-crud-e0079.firebasestorage.app",
  messagingSenderId: "693039862951",
  appId: "1:693039862951:web:57e17b8d80690310c97782",
  measurementId: "G-B1015SKRC4"
};


const firebaseConfigApp = initializeApp(firebaseConfig);
 export default firebaseConfigApp