const express = require('express')
const mongoose = require('mongoose')
const Session = require('../models/mongo/Session')
const { authenticateToken } = require('../middleware/auth')

const router = express.Router()

// GET /api/report/history — Return authenticated user's completed interview sessions
router.get('/history', authenticateToken, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ reports: [], message: 'Database offline; no persisted report history available.' })
    }

    const sessions = await Session.find({
      userId: req.user.id,
      status: 'completed'
    })
      .select('sessionId role company stage codeScore startedAt completedAt')
      .sort({ completedAt: -1, startedAt: -1 })
      .limit(50)
      .maxTimeMS(2000)

    res.json({ reports: sessions })
  } catch (err) {
    console.error('[Report] Failed to load report history:', err.message)
    res.status(500).json({ error: 'Failed to retrieve report history' })
  }
})

module.exports = router
