const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true },
  explanation: { type: String },
  course: { type: String, required: true },
  topic: { type: String, required: true },
  level: { type: String, enum: ['100L', '200L', '300L', '400L', '500L'], required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  approved: { type: Boolean, default: false },
  tags: [String],
  usage: {
    timesUsed: { type: Number, default: 0 },
    correctRate: { type: Number, default: 0 }
  }
}, { timestamps: true });

questionSchema.index({ course: 1, topic: 1, level: 1 });

module.exports = mongoose.model('Question', questionSchema);