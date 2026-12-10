import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuration from firebase-applet-config.json
const firebaseConfig = {
  projectId: "engaged-catbird-j83b3",
  appId: "1:282865779708:web:436e146d0e4ee4baa2e879",
  apiKey: "AIzaSyD0VOEkpKrE3morLJAlb6gQnhfLdGqb9Ao",
  authDomain: "engaged-catbird-j83b3.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-5387e807-ee79-437d-8ebd-1bc041c05f27",
  storageBucket: "engaged-catbird-j83b3.firebasestorage.app",
  messagingSenderId: "282865779708"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore & Auth
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

