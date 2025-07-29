const express = require('express');
const router = express.Router();
const MoodEntry = require('../models/MoodEntry');

// POST /api/mood - Save new mood entry
router.post('/', async (req, res) => {
  try {
    const { userId, moodName, emoji, color, vibe, note, date } = req.body;
    if (!userId || !moodName || !emoji || !color || !vibe || !date) {
      return res.status(400).json({ success: false, message: 'Missing required fields.' });
    }
    const entry = await MoodEntry.create({ userId, moodName, emoji, color, vibe, note, date });
    res.status(201).json({ success: true, entry });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'Mood already logged for this date.' });
    }
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// GET /api/mood/:userId - Get all mood entries for a user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const entries = await MoodEntry.find({ userId }).sort({ date: 1 });
    res.json({ success: true, entries });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

module.exports = router; 