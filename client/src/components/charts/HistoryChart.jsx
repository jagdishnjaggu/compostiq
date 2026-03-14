import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';

export default function HistoryChart({
  data = [],
  dataKey,
  name,
  color = '#10b981',
  unit = '',
  optimalLow,
  optimalHigh,
  dangerLine,
}) {
  const formatted = data.map((d) => ({
    ...d,
    time: new Date(d.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }));

  const sampled = formatted.length > 120
    ? formatted.filter((_, i) => i % Math.ceil(formatted.length / 120) === 0)
    : formatted;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        {name}
      </h3>

      {sampled.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-gray-400 text-sm">
          No data available for this range
        </div>
      ) : (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sampled} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: '#9ca3af' }}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '13px',
                }}
                formatter={(val) => [`${val}${unit}`, name]}
              />
              {optimalLow !== undefined && (
                <ReferenceLine y={optimalLow} stroke="#10b981" strokeDasharray="5 5" label={{ value: 'Min', fontSize: 10 }} />
              )}
              {optimalHigh !== undefined && (
                <ReferenceLine y={optimalHigh} stroke="#10b981" strokeDasharray="5 5" label={{ value: 'Max', fontSize: 10 }} />
              )}
              {dangerLine !== undefined && (
                <ReferenceLine y={dangerLine} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Danger', fontSize: 10 }} />
              )}
              <Area
                type="monotone"
                dataKey={dataKey}
                stroke={color}
                strokeWidth={2}
                fill={`url(#gradient-${dataKey})`}
                dot={false}
                activeDot={{ r: 3 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
