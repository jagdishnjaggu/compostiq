const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');

// GET /api/alerts — get recent alerts
router.get('/', async (req, res) => {
  try {
    const { limit: queryLimit } = req.query;
    const limit = parseInt(queryLimit) || 50;

    const alerts = await Alert.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
