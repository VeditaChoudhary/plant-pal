// lib/firebaseConfig.ts

import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, Database } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Export the database reference
export const db = getDatabase(app);

// Data structure types
export interface WeatherStationData {
  temperature: number;
  humidity: number;
  airQuality: number;
  timestamp: number;
}

export interface PlantSensorData {
  soilMoisture: number;
  lightLevel: number;
  ledStatus: 'red' | 'yellow' | 'green';
  plantId: string;
  plantName: string;
  timestamp: number;
}

// Test the connection
const connectedRef = ref(db, '.info/connected');
onValue(connectedRef, (snap: { val: () => boolean }) => {
  if (snap.val() === true) {
    console.log('Connected to Firebase!');
  } else {
    console.log('Not connected to Firebase');
  }
});
