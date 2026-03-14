require('dotenv').config();

const API_URL = `http://localhost:${process.env.PORT || 5000}/api/sensor-data`;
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

function generateReading() {
  tick++;

  // Temperature: simulate a composting cycle over time
  // Rises through mesophilic -> thermophilic, then occasionally cools
  if (tick % 120 === 0) tempTrend *= -1;
  baseTemp += tempTrend * (0.3 + Math.random() * 0.4);
  const temperature = clamp(
    baseTemp + (Math.random() - 0.5) * 3,
    20, 72
  );

  // Moisture: slow drift with noise
  baseMoisture += (Math.random() - 0.52) * 1.5;
  const moisture = clamp(
    baseMoisture + (Math.random() - 0.5) * 4,
    30, 70
  );

  // Gas: mostly low with occasional spikes
  const gasSpike = Math.random() > 0.92 ? 150 + Math.random() * 200 : 0;
  baseGas += (Math.random() - 0.5) * 20;
  baseGas = clamp(baseGas, 80, 250);
  const gasLevel = clamp(Math.round(baseGas + gasSpike), 50, 500);

  // Fill level: gradually increases
  baseFill += 0.05 + Math.random() * 0.1;
  const fillLevel = clamp(
    baseFill + (Math.random() - 0.5) * 2,
    15, 98
  );

  return {
    deviceId: 'compost-bin-01',
    temperature: parseFloat(temperature.toFixed(1)),
    moisture: parseFloat(moisture.toFixed(1)),
    gasLevel,
    fillLevel: parseFloat(fillLevel.toFixed(1)),
  };
}

async function sendReading() {
  const reading = generateReading();
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reading),
    });

    if (response.ok) {
      const data = await response.json();
      console.log(
        `[Tick ${tick}] Temp: ${reading.temperature}°C | ` +
        `Moisture: ${reading.moisture}% | Gas: ${reading.gasLevel} PPM | ` +
        `Fill: ${reading.fillLevel}% | Phase: ${data.data.phase}`
      );
    } else {
      console.error(`HTTP ${response.status}: ${await response.text()}`);
    }
  } catch (error) {
    console.error(`Failed to send reading: ${error.message}`);
  }
}

console.log('CompostIQ Simulator started — sending data every 5 seconds');
console.log(`Target: ${API_URL}\n`);

setInterval(sendReading, INTERVAL_MS);
sendReading();
