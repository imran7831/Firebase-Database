
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDznyM6dMsJtILWZNq0Dx45sEWIjPV3Gy4",
  authDomain: "fir-storage-4180b.firebaseapp.com",
  projectId: "fir-storage-4180b",
  storageBucket: "fir-storage-4180b.firebasestorage.app",
  messagingSenderId: "69921194912",
  appId: "1:69921194912:web:d869e734eb206fa5355ac5",
   databaseURL: "https://fir-storage-4180b-default-rtdb.firebaseio.com/",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);