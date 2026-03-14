import { PHASE_INFO } from '../../utils/thresholds';

export default function PhaseIndicator({ phase }) {
  const info = PHASE_INFO[phase] || PHASE_INFO.mesophilic;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Composting Phase
      </h3>

      <div className="flex items-center gap-4 mb-4">
        <div className={`px-4 py-2 rounded-xl ${info.bg}`}>
          <span className={`text-lg font-bold ${info.color}`}>{info.label}</span>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-5">{info.description}</p>

      {/* Phase progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Mesophilic</span>
          <span>Thermophilic</span>
          <span>Cooling</span>
          <span>Curing</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-400 via-orange-400 via-cyan-400 to-green-500 transition-all duration-1000"
            style={{ width: `${info.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
