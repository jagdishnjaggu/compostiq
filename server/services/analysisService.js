const THRESHOLDS = {
  temperature: { low: 25, optimalLow: 40, optimalHigh: 65, high: 70 },
  moisture: { low: 40, optimalLow: 40, optimalHigh: 60, high: 65 },
  gasLevel: { warning: 300, danger: 400 },
  fillLevel: { warning: 80, danger: 90 },
};

function detectPhase(temperature, history = []) {
  if (temperature >= 40 && temperature <= 65) return 'thermophilic';
  if (temperature > 65) return 'thermophilic';

  const recentTemps = history.slice(-10).map(r => r.temperature);
  const hadThermophilic = recentTemps.some(t => t >= 40);
  const isCooling = hadThermophilic && temperature < 40;

  if (isCooling) {
    const stableCount = recentTemps.filter(t => t < 35).length;
    if (stableCount >= 8) return 'curing';
    return 'cooling';
  }

  return 'mesophilic';
}

function generateAlerts(data) {
  const alerts = [];
  const { temperature, moisture, gasLevel, fillLevel } = data;

  if (temperature > THRESHOLDS.temperature.high) {
    alerts.push({
      type: 'temperature',
      severity: 'danger',
      message: 'Temperature too high! Turn the pile to cool it down.',
    });
  } else if (temperature < THRESHOLDS.temperature.low) {
    alerts.push({
      type: 'temperature',
      severity: 'warning',
      message: 'Temperature too low. Add nitrogen-rich greens to heat up.',
    });
  }

  if (moisture < THRESHOLDS.moisture.low) {
    alerts.push({
      type: 'moisture',
      severity: 'warning',
      message: 'Moisture too low. Add water evenly across the pile.',
    });
  } else if (moisture > THRESHOLDS.moisture.high) {
    alerts.push({
      type: 'moisture',
      severity: 'danger',
      message: 'Moisture too high! Add dry brown materials (leaves, cardboard).',
    });
  }

  if (gasLevel > THRESHOLDS.gasLevel.danger) {
    alerts.push({
      type: 'gas',
      severity: 'danger',
      message: 'High VOC/ammonia detected! Possible anaerobic zone — turn the pile immediately.',
    });
  } else if (gasLevel > THRESHOLDS.gasLevel.warning) {
    alerts.push({
      type: 'gas',
      severity: 'warning',
      message: 'Elevated gas levels. Consider turning the pile for better aeration.',
    });
  }

  if (fillLevel > THRESHOLDS.fillLevel.danger) {
    alerts.push({
      type: 'fillLevel',
      severity: 'danger',
      message: 'Bin nearly full! Consider starting a new compost bin.',
    });
  } else if (fillLevel > THRESHOLDS.fillLevel.warning) {
    alerts.push({
      type: 'fillLevel',
      severity: 'warning',
      message: 'Bin is getting full. Plan for a new bin soon.',
    });
  }

  return alerts;
}

function generateSuggestions(data, phase) {
  const suggestions = [];

  switch (phase) {
    case 'mesophilic':
      suggestions.push('Your compost is in the initial mesophilic phase. Ensure a good mix of greens and browns.');
      if (data.temperature < 30) {
        suggestions.push('Add nitrogen-rich materials (food scraps, grass clippings) to boost microbial activity.');
      }
      break;
    case 'thermophilic':
      suggestions.push('Great! Your compost has reached thermophilic temperatures — pathogens and weed seeds are being destroyed.');
      if (data.temperature > 60) {
        suggestions.push('Monitor closely — if it exceeds 65°C, turn the pile to prevent beneficial microbe die-off.');
      }
      break;
    case 'cooling':
      suggestions.push('The pile is cooling down. This is normal after the thermophilic phase.');
      suggestions.push('Consider turning the pile to reactivate heating, or let it continue to the curing phase.');
      break;
    case 'curing':
      suggestions.push('Your compost is in the curing/maturation phase. Let it rest for 2-4 weeks.');
      suggestions.push('The compost should smell earthy. If it smells bad, it needs more aeration.');
      break;
  }

  if (data.moisture >= 40 && data.moisture <= 60) {
    suggestions.push('Moisture levels are optimal — keep it up!');
  }

  return suggestions;
}

module.exports = {
  THRESHOLDS,
  detectPhase,
  generateAlerts,
  generateSuggestions,
};
