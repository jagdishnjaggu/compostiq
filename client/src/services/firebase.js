import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  where,
  getDocs,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB5P58xcFjAAreRd_kZHo8O4YSvoi9TV2I",
  authDomain: "compostiq-48e06.firebaseapp.com",
  projectId: "compostiq-48e06",
  storageBucket: "compostiq-48e06.firebasestorage.app",
  messagingSenderId: "638463246176",
  appId: "1:638463246176:web:77c89ba684bdba50dae805",
  measurementId: "G-91BVTJPWF2",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const sensorDataRef = collection(db, 'sensorData');

export {
  db,
  sensorDataRef,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  where,
  getDocs,
  onSnapshot,
  Timestamp,
};
