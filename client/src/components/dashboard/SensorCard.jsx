import { getStatus, STATUS_COLORS } from '../../utils/thresholds';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function SensorCard({ title, value, unit, icon: Icon, sensorKey, history = [] }) {
  const status = getStatus(sensorKey, value);
  const colors = STATUS_COLORS[status];

  const sparkData = history.slice(-20).map((d, i) => ({
    i,
    v: d[sensorKey] ?? 0,
  }));

  const sparkColor = status === 'optimal' ? '#10b981' : status === 'warning' ? '#f59e0b' : status === 'danger' ? '#ef4444' : '#6b7280';

  return (
    <div className={`rounded-2xl border-2 ${colors.border} ${colors.bg} p-5 transition-all hover:shadow-md`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            status === 'optimal' ? 'bg-emerald-200' :
            status === 'warning' ? 'bg-amber-200' :
            status === 'danger' ? 'bg-red-200' : 'bg-gray-200'
          }`}>
            <Icon className={`w-5 h-5 ${colors.text}`} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold ${colors.text}`}>
                {value !== null && value !== undefined ? value.toFixed(1) : '--'}
              </span>
              <span className="text-sm text-gray-400">{unit}</span>
            </div>
          </div>
        </div>
        <div className={`w-3 h-3 rounded-full ${colors.dot} animate-pulse`} />
      </div>

      {sparkData.length > 2 && (
        <div className="h-12 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={sparkColor}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="mt-2 flex items-center gap-1.5">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
          status === 'optimal' ? 'bg-emerald-200 text-emerald-800' :
          status === 'warning' ? 'bg-amber-200 text-amber-800' :
          status === 'danger' ? 'bg-red-200 text-red-800' : 'bg-gray-200 text-gray-800'
        }`}>
          {status === 'optimal' ? 'Optimal' : status === 'warning' ? 'Warning' : status === 'danger' ? 'Critical' : 'Normal'}
        </span>
      </div>
    </div>
  );
}
