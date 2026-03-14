import { Trash2 } from 'lucide-react';

export default function FillLevel({ level = 0 }) {
  const clampedLevel = Math.min(100, Math.max(0, level));
  const getColor = () => {
    if (clampedLevel > 90) return { bar: 'bg-red-500', text: 'text-red-600', label: 'Almost Full!' };
    if (clampedLevel > 80) return { bar: 'bg-amber-500', text: 'text-amber-600', label: 'Getting Full' };
    return { bar: 'bg-emerald-500', text: 'text-emerald-600', label: 'Good' };
  };
  const color = getColor();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Bin Fill Level
      </h3>

      <div className="flex items-center gap-6">
        {/* Visual bin */}
        <div className="relative w-20 h-28 border-4 border-gray-300 rounded-b-xl rounded-t-lg overflow-hidden bg-gray-50">
          <div
            className={`absolute bottom-0 left-0 right-0 ${color.bar} transition-all duration-1000 rounded-b-lg`}
            style={{ height: `${clampedLevel}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Trash2 className="w-6 h-6 text-gray-400 opacity-50" />
          </div>
        </div>

        <div>
          <div className="flex items-baseline gap-1">
            <span className={`text-3xl font-bold ${color.text}`}>
              {clampedLevel.toFixed(0)}
            </span>
            <span className="text-lg text-gray-400">%</span>
          </div>
          <p className={`text-sm font-medium ${color.text}`}>{color.label}</p>
        </div>
      </div>
    </div>
  );
}
