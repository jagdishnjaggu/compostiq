const express = require('express');
const router = express.Router();
const { chat } = require('../services/geminiService');
const SensorData = require('../models/SensorData');

// POST /api/chat — send a message to the chatbot
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const latestReading = await SensorData.findOne({ deviceId: 'compost-bin-01' })
      .sort({ createdAt: -1 })
      .lean();

    const sensorContext = latestReading ? {
      temperature: latestReading.temperature,
      moisture: latestReading.moisture,
      gasLevel: latestReading.gasLevel,
      fillLevel: latestReading.fillLevel,
      phase: latestReading.phase,
    } : null;

    const reply = await chat(message, sensorContext);

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
