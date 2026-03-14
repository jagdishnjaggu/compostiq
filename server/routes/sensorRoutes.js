const express = require('express');
const router = express.Router();
const SensorData = require('../models/SensorData');
const { detectPhase, generateAlerts, generateSuggestions } = require('../services/analysisService');

// POST /api/sensor-data — receive new sensor reading (from ESP32 or simulator)
router.post('/', async (req, res) => {
  try {
    const { deviceId, temperature, moisture, gasLevel, fillLevel } = req.body;

    const history = await SensorData.find({ deviceId: deviceId || 'compost-bin-01' })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    const phase = detectPhase(temperature, history);
    const alerts = generateAlerts({ temperature, moisture, gasLevel, fillLevel });
    const suggestions = generateSuggestions({ temperature, moisture, gasLevel, fillLevel }, phase);

    const sensorData = await SensorData.create({
      deviceId: deviceId || 'compost-bin-01',
      temperature,
      moisture,
      gasLevel,
      fillLevel,
      phase,
      alerts,
    });

    const io = req.app.get('io');
    if (io) {
      io.emit('new-reading', {
        ...sensorData.toObject(),
        suggestions,
      });

      if (alerts.length > 0) {
        io.emit('alert', alerts);
      }
    }

    res.status(201).json({ data: sensorData, suggestions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/sensor-data — query sensor readings with optional time filter
router.get('/', async (req, res) => {
  try {
    const { range, deviceId, limit: queryLimit } = req.query;
    const filter = { deviceId: deviceId || 'compost-bin-01' };

    if (range) {
      const now = new Date();
      const rangeMap = {
        '1h': 60 * 60 * 1000,
        '24h': 24 * 60 * 60 * 1000,
        '7d': 7 * 24 * 60 * 60 * 1000,
        '30d': 30 * 24 * 60 * 60 * 1000,
      };
      if (rangeMap[range]) {
        filter.createdAt = { $gte: new Date(now - rangeMap[range]) };
      }
    }

    const limit = parseInt(queryLimit) || 500;
    const data = await SensorData.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.json(data.reverse());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/sensor-data/latest — get the most recent reading
router.get('/latest', async (req, res) => {
  try {
    const data = await SensorData.findOne({ deviceId: req.query.deviceId || 'compost-bin-01' })
      .sort({ createdAt: -1 })
      .lean();

    if (!data) {
      return res.json(null);
    }

    const suggestions = generateSuggestions(data, data.phase);
    res.json({ ...data, suggestions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/sensor-data/stats — get aggregated statistics
router.get('/stats', async (req, res) => {
  try {
    const { range } = req.query;
    const filter = { deviceId: 'compost-bin-01' };

    if (range) {
      const now = new Date();
      const rangeMap = {
        '1h': 60 * 60 * 1000,
        '24h': 24 * 60 * 60 * 1000,
        '7d': 7 * 24 * 60 * 60 * 1000,
        '30d': 30 * 24 * 60 * 60 * 1000,
      };
      if (rangeMap[range]) {
        filter.createdAt = { $gte: new Date(now - rangeMap[range]) };
      }
    }

    const stats = await SensorData.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          avgTemp: { $avg: '$temperature' },
          minTemp: { $min: '$temperature' },
          maxTemp: { $max: '$temperature' },
          avgMoisture: { $avg: '$moisture' },
          minMoisture: { $min: '$moisture' },
          maxMoisture: { $max: '$moisture' },
          avgGas: { $avg: '$gasLevel' },
          minGas: { $min: '$gasLevel' },
          maxGas: { $max: '$gasLevel' },
          avgFill: { $avg: '$fillLevel' },
          minFill: { $min: '$fillLevel' },
          maxFill: { $max: '$fillLevel' },
          count: { $sum: 1 },
        },
      },
    ]);

    res.json(stats[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
