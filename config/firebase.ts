
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDvzKqZWi66e5cZmWJQbjBBo9VnvvZJc",
  authDomain: "prueba-e01d8.firebaseapp.com",
  databaseURL: "https://prueba-e01d8-default-rtdb.firebaseio.com",
  projectId: "prueba-e01d8",
  storageBucket: "prueba-e01d8.firebasestorage.app",
  messagingSenderId: "822321001891",
  appId: "1:822321001891:web:2a5b9395c8367747c9d616",
  measurementId: "G-5JTBLYP410"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);