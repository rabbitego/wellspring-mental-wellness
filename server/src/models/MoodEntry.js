import mongoose from 'mongoose';

export const MOOD_SCORE_MAP = {
  radiant: 5,
  good: 4,
  calm: 4,
  okay: 3,
  low: 2,
  anxious: 2,
  overwhelmed: 1,
};

const moodEntrySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    mood: {
      type: String,
      enum: Object.keys(MOOD_SCORE_MAP),
      required: [true, 'Mood is required'],
    },
    score: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    energy: {
      type: Number,
      min: 1,
      max: 5,
      default: 3,
    },
    tags: {
      type: [String],
      default: [],
    },
    note: {
      type: String,
      trim: true,
      maxlength: [1000, 'Note cannot exceed 1000 characters'],
      default: '',
    },
    entryDate: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

moodEntrySchema.index({ user: 1, entryDate: -1 });

const MoodEntry = mongoose.model('MoodEntry', moodEntrySchema);
export default MoodEntry;
