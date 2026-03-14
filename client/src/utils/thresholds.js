export const THRESHOLDS = {
  temperature: { low: 25, optimalLow: 40, optimalHigh: 65, high: 70 },
  moisture: { low: 40, optimalLow: 40, optimalHigh: 60, high: 65 },
  gasLevel: { warning: 300, danger: 400 },
  fillLevel: { warning: 80, danger: 90 },
};

export function getStatus(sensor, value) {
  const t = THRESHOLDS[sensor];
  if (!t) return 'normal';

  if (sensor === 'temperature') {
    if (value >= t.optimalLow && value <= t.optimalHigh) return 'optimal';
    if (value < t.low || value > t.high) return 'danger';
    return 'warning';
  }
  if (sensor === 'moisture') {
    if (value >= t.optimalLow && value <= t.optimalHigh) return 'optimal';
    if (value < t.low || value > t.high) return 'danger';
    return 'warning';
  }
  if (sensor === 'gasLevel') {
    if (value > t.danger) return 'danger';
    if (value > t.warning) return 'warning';
    return 'optimal';
  }
  if (sensor === 'fillLevel') {
    if (value > t.danger) return 'danger';
    if (value > t.warning) return 'warning';
    return 'optimal';
  }
  return 'normal';
}

export const STATUS_COLORS = {
  optimal: { bg: 'bg-emerald-50', border: 'border-emerald-400', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-400', text: 'text-amber-700', dot: 'bg-amber-500' },
  danger: { bg: 'bg-red-50', border: 'border-red-400', text: 'text-red-700', dot: 'bg-red-500' },
  normal: { bg: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-700', dot: 'bg-gray-400' },
};

export const PHASE_INFO = {
  mesophilic: {
    label: 'Mesophilic',
    description: 'Initial phase — moderate temperature microbes breaking down material',
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    progress: 25,
  },
  thermophilic: {
    label: 'Thermophilic',
    description: 'Peak phase — high-temperature microbes destroying pathogens & weeds',
    color: 'text-orange-600',
    bg: 'bg-orange-100',
    progress: 50,
  },
  cooling: {
    label: 'Cooling',
    description: 'Cooling down — primary decomposition complete, fungi begin working',
    color: 'text-cyan-600',
    bg: 'bg-cyan-100',
    progress: 75,
  },
  curing: {
    label: 'Curing',
    description: 'Maturation phase — compost stabilizing, almost ready to use',
    color: 'text-green-600',
    bg: 'bg-green-100',
    progress: 95,
  },
};
