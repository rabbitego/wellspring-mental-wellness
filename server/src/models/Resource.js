import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['article', 'breathing', 'mindfulness', 'coping', 'sleep', 'crisis'],
      required: true,
      index: true,
    },
    summary: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    durationMinutes: {
      type: Number,
      default: 5,
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'any'],
      default: 'any',
    },
    tags: {
      type: [String],
      default: [],
    },
    breathingPattern: {
      inhale: { type: Number },
      hold: { type: Number },
      exhale: { type: Number },
      holdAfter: { type: Number },
      cycles: { type: Number },
    },
    coverImage: {
      type: String,
      default: '',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    sourceLabel: {
      type: String,
      default: 'Wellspring Editorial',
    },
  },
  { timestamps: true }
);

const Resource = mongoose.model('Resource', resourceSchema);
export default Resource;
