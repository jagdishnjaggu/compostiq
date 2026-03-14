import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB5P58xcFjAAreRd_kZHo8O4YSvoi9TV2I",
  authDomain: "compostiq-48e06.firebaseapp.com",
  projectId: "compostiq-48e06",
  storageBucket: "compostiq-48e06.firebasestorage.app",
  messagingSenderId: "638463246176",
  appId: "1:638463246176:web:77c89ba684bdba50dae805",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const sensorDataRef = collection(db, 'sensorData');

const INTERVAL_MS = 20 * 60 * 1000; // 20 minutes

let tick = 0;
let baseTemp = 30;
let baseMoisture = 50;
let baseGas = 150;
let baseFill = 25;
let tempTrend = 1;

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function detectPhase(temperature) {
  if (temperature >= 40 && temperature <= 65) return 'thermophilic';
  if (temperature > 65) return 'thermophilic';
  if (temperature < 30) return 'mesophilic';
  return 'mesophilic';
}

function generateReading() {
  tick++;

  if (tick % 120 === 0) tempTrend *= -1;
  baseTemp += tempTrend * (0.3 + Math.random() * 0.4);
  const temperature = clamp(baseTemp + (Math.random() - 0.5) * 3, 20, 72);

  baseMoisture += (Math.random() - 0.52) * 1.5;
  const moisture = clamp(baseMoisture + (Math.random() - 0.5) * 4, 30, 70);

  const gasSpike = Math.random() > 0.92 ? 150 + Math.random() * 200 : 0;
  baseGas += (Math.random() - 0.5) * 20;
  baseGas = clamp(baseGas, 80, 250);
  const gasLevel = clamp(Math.round(baseGas + gasSpike), 50, 500);

  baseFill += 0.05 + Math.random() * 0.1;
  const fillLevel = clamp(baseFill + (Math.random() - 0.5) * 2, 15, 98);

  const phase = detectPhase(temperature);

  return {
    deviceId: 'compost-bin-01',
    temperature: parseFloat(temperature.toFixed(1)),
    moisture: parseFloat(moisture.toFixed(1)),
    gasLevel,
    fillLevel: parseFloat(fillLevel.toFixed(1)),
    phase,
    alerts: [],
    createdAt: Timestamp.now(),
  };
}

async function sendReading() {
  const reading = generateReading();
  try {
    await addDoc(sensorDataRef, reading);
    console.log(
      `[Tick ${tick}] Temp: ${reading.temperature}°C | ` +
      `Moisture: ${reading.moisture}% | Gas: ${reading.gasLevel} PPM | ` +
      `Fill: ${reading.fillLevel}% | Phase: ${reading.phase}`
    );
  } catch (error) {
    console.error(`Failed to write: ${error.message}`);
  }
}

console.log('CompostIQ Simulator (Firebase) — sending data every 20 minutes');
console.log(`Firestore project: ${firebaseConfig.projectId}\n`);

sendReading();
setInterval(sendReading, INTERVAL_MS);
