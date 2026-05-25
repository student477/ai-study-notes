const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Please provide note content'],
    },
    summary: {
      type: String,
      default: null,
    },
    quiz: {
      type: Array,
      default: [],
    },
    subject: {
      type: String,
      default: 'General',
    },
    tags: {
      type: [String],
      default: [],
    },
    isProcessed: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
