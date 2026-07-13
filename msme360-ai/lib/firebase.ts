// TODO: Initialize Firebase app and export service instances
// Requirements:
//   - Initialize Firebase app (singleton pattern — prevent re-initialization in Next.js HMR)
//   - Export: auth, db (Firestore), storage
//   - Read all config values from environment variables (process.env.NEXT_PUBLIC_FIREBASE_*)
//   - For server-side Admin SDK usage, create a separate lib/firebase-admin.ts
//
// Environment variables needed (.env.local):
//   NEXT_PUBLIC_FIREBASE_API_KEY
//   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
//   NEXT_PUBLIC_FIREBASE_PROJECT_ID
//   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
//   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
//   NEXT_PUBLIC_FIREBASE_APP_ID

// TODO: import { initializeApp, getApps } from 'firebase/app';
// TODO: import { getAuth } from 'firebase/auth';
// TODO: import { getFirestore } from 'firebase/firestore';
// TODO: import { getStorage } from 'firebase/storage';

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
    messagingSenderId:
        process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
