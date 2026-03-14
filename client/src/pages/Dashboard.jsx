import { Thermometer, Droplets, Wind, Ruler } from 'lucide-react';
import { useSensorData } from '../hooks/useSensorData';
import SensorCard from '../components/dashboard/SensorCard';
import PhaseIndicator from '../components/dashboard/PhaseIndicator';
import AlertPanel from '../components/dashboard/AlertPanel';
import FillLevel from '../components/dashboard/FillLevel';
import TrendChart from '../components/charts/TrendChart';

export default function Dashboard() {
  const { latest, history, alerts, loading } = useSensorData();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-40 bg-gray-200 rounded-2xl" />
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-time composting monitor &mdash; Compost Bin 01
        </p>
      </div>

      {/* Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SensorCard
          title="Temperature"
          value={latest?.temperature ?? null}
          unit="°C"
          icon={Thermometer}
          sensorKey="temperature"
          history={history}
        />
        <SensorCard
          title="Moisture"
          value={latest?.moisture ?? null}
          unit="%"
          icon={Droplets}
          sensorKey="moisture"
          history={history}
        />
        <SensorCard
          title="Gas Level"
          value={latest?.gasLevel ?? null}
          unit="PPM"
          icon={Wind}
          sensorKey="gasLevel"
          history={history}
        />
        <SensorCard
          title="Fill Level"
          value={latest?.fillLevel ?? null}
          unit="%"
          icon={Ruler}
          sensorKey="fillLevel"
          history={history}
        />
      </div>

      {/* Phase + Alerts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-1">
          <PhaseIndicator phase={latest?.phase || 'mesophilic'} />
        </div>
        <div className="lg:col-span-1">
          <AlertPanel alerts={alerts} suggestions={latest?.suggestions} />
        </div>
        <div className="lg:col-span-1">
          <FillLevel level={latest?.fillLevel ?? 0} />
        </div>
      </div>

      {/* Trend Chart */}
      <TrendChart data={history} title="Temperature & Moisture — Last 24 Hours" />
    </div>
  );
}
