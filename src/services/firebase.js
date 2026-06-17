import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCnqpjSI6UokkQ7zmfDquhXF6w6o15nmFM",
  authDomain: "books-imcb.firebaseapp.com",
  projectId: "books-imcb",
  storageBucket: "books-imcb.firebasestorage.app",
  messagingSenderId: "239385907910",
  appId: "1:239385907910:web:d940ced8cca77be05d7dc7",
};

const app = initializeApp(firebaseConfig);

export default app;