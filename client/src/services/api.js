import {
  sensorDataRef,
  query,
  orderBy,
  limit,
  where,
  getDocs,
  Timestamp,
} from './firebase';
import { detectPhase, generateAlerts, generateSuggestions } from '../utils/thresholds';

function getTimeFilter(range) {
  const now = new Date();
  const ms = {
    '1h': 60 * 60 * 1000,
    '24h': 24 * 60 * 60 * 1000,
    '7d': 7 * 24 * 60 * 60 * 1000,
    '30d': 30 * 24 * 60 * 60 * 1000,
  };
  return new Date(now.getTime() - (ms[range] || ms['24h']));
}

export async function fetchSensorData(range = '24h', maxResults = 500) {
  const since = getTimeFilter(range);
  const q = query(
    sensorDataRef,
    where('createdAt', '>=', Timestamp.fromDate(since)),
    orderBy('createdAt', 'asc'),
    limit(maxResults)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    _id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  }));
}

export async function fetchLatestReading() {
  const q = query(sensorDataRef, orderBy('createdAt', 'desc'), limit(1));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];
  const data = {
    _id: doc.id,
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  };

  data.suggestions = generateSuggestions(data, data.phase);
  return data;
}

export async function fetchStats(range = '24h') {
  const data = await fetchSensorData(range, 1000);
  if (data.length === 0) return null;

  const temps = data.map(d => d.temperature);
  const moistures = data.map(d => d.moisture);
  const gases = data.map(d => d.gasLevel);
  const fills = data.map(d => d.fillLevel);

  const avg = arr => arr.reduce((a, b) => a + b, 0) / arr.length;

  return {
    avgTemp: avg(temps),
    minTemp: Math.min(...temps),
    maxTemp: Math.max(...temps),
    avgMoisture: avg(moistures),
    minMoisture: Math.min(...moistures),
    maxMoisture: Math.max(...moistures),
    avgGas: avg(gases),
    minGas: Math.min(...gases),
    maxGas: Math.max(...gases),
    avgFill: avg(fills),
    minFill: Math.min(...fills),
    maxFill: Math.max(...fills),
    count: data.length,
  };
}
