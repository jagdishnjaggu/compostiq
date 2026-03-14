import { useState, useEffect } from 'react';
import { fetchSensorData, fetchStats } from '../services/api';
import HistoryChart from '../components/charts/HistoryChart';
import StatsCard from '../components/charts/StatsCard';

const TIME_RANGES = [
  { key: '1h', label: '1 Hour' },
  { key: '24h', label: '24 Hours' },
  { key: '7d', label: '7 Days' },
  { key: '30d', label: '30 Days' },
];

export default function Analytics() {
  const [range, setRange] = useState('24h');
  const [data, setData] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    Promise.all([fetchSensorData(range, 500), fetchStats(range)])
      .then(([sensorData, statsData]) => {
        if (cancelled) return;
        setData(sensorData);
        setStats(statsData);
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [range]);

  const latest = data.length > 0 ? data[data.length - 1] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Historical trends and statistics</p>
        </div>

        <div className="flex bg-gray-100 rounded-xl p-1">
          {TIME_RANGES.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setRange(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                range === key
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="animate-pulse space-y-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-56 bg-gray-200 rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              label="Temperature"
              min={stats?.minTemp}
              max={stats?.maxTemp}
              avg={stats?.avgTemp}
              current={latest?.temperature}
              unit="°C"
              color="red"
            />
            <StatsCard
              label="Moisture"
              min={stats?.minMoisture}
              max={stats?.maxMoisture}
              avg={stats?.avgMoisture}
              current={latest?.moisture}
              unit="%"
              color="blue"
            />
            <StatsCard
              label="Gas Level"
              min={stats?.minGas}
              max={stats?.maxGas}
              avg={stats?.avgGas}
              current={latest?.gasLevel}
              unit=" PPM"
              color="amber"
            />
            <StatsCard
              label="Fill Level"
              min={stats?.minFill}
              max={stats?.maxFill}
              avg={stats?.avgFill}
              current={latest?.fillLevel}
              unit="%"
              color="emerald"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HistoryChart
              data={data}
              dataKey="temperature"
              name="Temperature (°C)"
              color="#ef4444"
              unit="°C"
              optimalLow={40}
              optimalHigh={65}
            />
            <HistoryChart
              data={data}
              dataKey="moisture"
              name="Moisture (%)"
              color="#3b82f6"
              unit="%"
              optimalLow={40}
              optimalHigh={60}
            />
            <HistoryChart
              data={data}
              dataKey="gasLevel"
              name="Gas Level (PPM)"
              color="#f59e0b"
              unit=" PPM"
              dangerLine={400}
            />
            <HistoryChart
              data={data}
              dataKey="fillLevel"
              name="Fill Level (%)"
              color="#8b5cf6"
              unit="%"
              dangerLine={90}
            />
          </div>
        </>
      )}
    </div>
  );
}
