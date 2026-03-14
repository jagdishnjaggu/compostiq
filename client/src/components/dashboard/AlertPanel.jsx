import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

const severityConfig = {
  danger: {
    icon: AlertTriangle,
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    iconColor: 'text-red-500',
  },
  warning: {
    icon: AlertCircle,
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
    iconColor: 'text-amber-500',
  },
  info: {
    icon: Info,
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    iconColor: 'text-blue-500',
  },
};

export default function AlertPanel({ alerts = [], suggestions = [] }) {
  if (alerts.length === 0 && suggestions.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Alerts & Suggestions
        </h3>
        <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
          <div className="w-8 h-8 bg-emerald-200 rounded-lg flex items-center justify-center">
            <Info className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-sm text-emerald-700 font-medium">
            All systems normal — your compost is looking great!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Alerts & Suggestions
      </h3>

      <div className="space-y-3">
        {alerts.map((alert, i) => {
          const config = severityConfig[alert.severity] || severityConfig.info;
          const IconComp = config.icon;
          return (
            <div
              key={i}
              className={`flex items-start gap-3 p-3.5 rounded-xl border ${config.bg} ${config.border}`}
            >
              <IconComp className={`w-5 h-5 mt-0.5 flex-shrink-0 ${config.iconColor}`} />
              <p className={`text-sm ${config.text}`}>{alert.message}</p>
            </div>
          );
        })}

        {suggestions.map((suggestion, i) => (
          <div
            key={`s-${i}`}
            className="flex items-start gap-3 p-3.5 rounded-xl border bg-emerald-50 border-emerald-200"
          >
            <Info className="w-5 h-5 mt-0.5 flex-shrink-0 text-emerald-500" />
            <p className="text-sm text-emerald-700">{suggestion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
