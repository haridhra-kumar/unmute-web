const mongoose = require('mongoose');

const MoodEntrySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  moodName: { type: String, required: true },
  emoji: { type: String, required: true },
  color: { type: String, required: true },
  vibe: { type: String, required: true },
  note: { type: String },
  date: { type: String, required: true }, // YYYY-MM-DD
}, {
  timestamps: true
});

// Prevent duplicate entries for the same user/date
MoodEntrySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('MoodEntry', MoodEntrySchema); 