const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    default: 'compost-bin-01',
  },
  type: {
    type: String,
    required: true,
    enum: ['temperature', 'moisture', 'gas', 'fillLevel'],
  },
  severity: {
    type: String,
    required: true,
    enum: ['info', 'warning', 'danger'],
  },
  message: {
    type: String,
    required: true,
  },
  value: {
    type: Number,
  },
  acknowledged: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

alertSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Alert', alertSchema);
