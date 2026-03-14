const mongoose = require('mongoose');

const sensorDataSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    default: 'compost-bin-01',
  },
  temperature: {
    type: Number,
    required: true,
  },
  moisture: {
    type: Number,
    required: true,
  },
  gasLevel: {
    type: Number,
    required: true,
  },
  fillLevel: {
    type: Number,
    required: true,
  },
  phase: {
    type: String,
    enum: ['mesophilic', 'thermophilic', 'cooling', 'curing'],
    default: 'mesophilic',
  },
  alerts: [{
    type: {
      type: String,
    },
    severity: {
      type: String,
      enum: ['info', 'warning', 'danger'],
    },
    message: String,
  }],
}, {
  timestamps: true,
});

sensorDataSchema.index({ createdAt: -1 });
sensorDataSchema.index({ deviceId: 1, createdAt: -1 });

module.exports = mongoose.model('SensorData', sensorDataSchema);
