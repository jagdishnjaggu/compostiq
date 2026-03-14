import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

export default function StatsCard({ label, min, max, avg, current, unit = '', color = 'emerald' }) {
  const trend = current > avg ? 'up' : current < avg ? 'down' : 'flat';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h4 className="text-sm font-medium text-gray-500 mb-3">{label}</h4>

      <div className="grid grid-cols-2 gap-3">
        <div className="text-center p-2 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-400">Min</p>
          <p className="text-lg font-bold text-gray-700">
            {min?.toFixed(1) ?? '--'}<span className="text-xs text-gray-400">{unit}</span>
          </p>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-400">Max</p>
          <p className="text-lg font-bold text-gray-700">
            {max?.toFixed(1) ?? '--'}<span className="text-xs text-gray-400">{unit}</span>
          </p>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-400">Average</p>
          <p className="text-lg font-bold text-gray-700">
            {avg?.toFixed(1) ?? '--'}<span className="text-xs text-gray-400">{unit}</span>
          </p>
        </div>
        <div className={`text-center p-2 rounded-lg bg-${color}-50`}>
          <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
            Current
            {trend === 'up' && <TrendingUp className="w-3 h-3 text-red-500" />}
            {trend === 'down' && <TrendingDown className="w-3 h-3 text-blue-500" />}
            {trend === 'flat' && <Minus className="w-3 h-3 text-gray-400" />}
          </p>
          <p className={`text-lg font-bold text-${color}-600`}>
            {current?.toFixed(1) ?? '--'}<span className="text-xs text-gray-400">{unit}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
