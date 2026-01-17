const express = require('express');
const Question = require('../models/Question');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Get questions with filters
router.get('/', auth, async (req, res) => {
  try {
    const { course, topic, level, difficulty, page = 1, limit = 20 } = req.query;
    
    const filter = { approved: true };
    if (course) filter.course = course;
    if (topic) filter.topic = topic;
    if (level) filter.level = level;
    if (difficulty) filter.difficulty = difficulty;

    const questions = await Question.find(filter)
      .populate('createdBy', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Question.countDocuments(filter);
    res.json({ questions, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create question (admin/lecturer only)
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const question = new Question({ ...req.body, createdBy: req.user._id });
    await question.save();
    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get unique courses, topics, levels
router.get('/metadata', auth, async (req, res) => {
  try {
    const courses = await Question.distinct('course', { approved: true });
    const topics = await Question.distinct('topic', { approved: true });
    const levels = await Question.distinct('level', { approved: true });
    
    res.json({ courses, topics, levels });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;