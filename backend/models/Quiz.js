const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  questions: [{
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    selectedAnswer: Number,
    isCorrect: Boolean,
    timeSpent: Number
  }],
  course: String,
  topic: String,
  level: String,
  score: { type: Number, default: 0 },
  totalQuestions: Number,
  timeLimit: Number,
  completedAt: Date,
  aiRecommendations: {
    nextTopics: [String],
    studyPlan: String,
    weakAreas: [String]
  }
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);