import mongoose from 'mongoose';

const journalEntrySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [160, 'Title cannot exceed 160 characters'],
    },
    content: {
      type: String,
      required: [true, 'Journal content is required'],
      maxlength: [12000, 'Journal entry cannot exceed 12,000 characters'],
    },
    moodTag: {
      type: String,
      enum: ['radiant', 'good', 'calm', 'okay', 'low', 'anxious', 'overwhelmed', 'reflective'],
      default: 'reflective',
    },
    prompt: {
      type: String,
      trim: true,
      maxlength: [400, 'Prompt cannot exceed 400 characters'],
      default: '',
    },
    tags: {
      type: [String],
      default: [],
    },
    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

journalEntrySchema.index({ user: 1, isPinned: -1, createdAt: -1 });

const JournalEntry = mongoose.model('JournalEntry', journalEntrySchema);
export default JournalEntry;
