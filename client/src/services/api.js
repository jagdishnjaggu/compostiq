const API_BASE = import.meta.env.PROD
  ? 'https://compostiq.onrender.com/api'
  : '/api';

export async function fetchSensorData(range = '24h', limit = 500) {
  const res = await fetch(`${API_BASE}/sensor-data?range=${range}&limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch sensor data');
  return res.json();
}

export async function fetchLatestReading() {
  const res = await fetch(`${API_BASE}/sensor-data/latest`);
  if (!res.ok) throw new Error('Failed to fetch latest reading');
  return res.json();
}

export async function fetchStats(range = '24h') {
  const res = await fetch(`${API_BASE}/sensor-data/stats?range=${range}`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

export async function sendChatMessage(message) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error('Failed to send chat message');
  return res.json();
}
