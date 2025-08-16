import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyD3vcLf3-wpxN8CSAhCnBlPeFFSB3tNuJk",
  authDomain: "recipes-6dc7a.firebaseapp.com",
  projectId: "recipes-6dc7a",
  storageBucket: "recipes-6dc7a.appspot.com",
  messagingSenderId: "939884838879",
  appId: "1:939884838879:web:346d5a7b66633f933f4e6a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

export { db, storage, auth };
