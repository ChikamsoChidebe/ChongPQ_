const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const Question = require('../models/Question');
const User = require('../models/User');
const Quiz = require('../models/Quiz');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Get dashboard stats
router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalQuestions = await Question.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'student' });
    const totalQuizzes = await Quiz.countDocuments();
    const pendingQuestions = await Question.countDocuments({ approved: false });

    const recentActivity = await Quiz.find()
      .populate('student', 'name email')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      totalQuestions,
      totalUsers,
      totalQuizzes,
      pendingQuestions,
      recentActivity
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Bulk upload questions via CSV
router.post('/upload-questions', auth, adminAuth, upload.single('file'), async (req, res) => {
  try {
    const results = [];
    const errors = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        for (const row of results) {
          try {
            const question = new Question({
              question: row.question,
              options: [row.option1, row.option2, row.option3, row.option4],
              correctAnswer: parseInt(row.correctAnswer),
              explanation: row.explanation,
              course: row.course,
              topic: row.topic,
              level: row.level,
              difficulty: row.difficulty || 'medium',
              createdBy: req.user._id,
              approved: true
            });
            await question.save();
          } catch (error) {
            errors.push({ row, error: error.message });
          }
        }

        fs.unlinkSync(req.file.path); // Clean up uploaded file
        res.json({ 
          message: `${results.length - errors.length} questions uploaded successfully`,
          errors: errors.length > 0 ? errors : undefined
        });
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pending questions for approval
router.get('/pending-questions', auth, adminAuth, async (req, res) => {
  try {
    const questions = await Question.find({ approved: false })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Approve/reject question
router.patch('/questions/:id/approve', auth, adminAuth, async (req, res) => {
  try {
    const { approved } = req.body;
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      { approved },
      { new: true }
    );
    
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user performance analytics
router.get('/analytics/users', auth, adminAuth, async (req, res) => {
  try {
    const users = await User.find({ role: 'student' })
      .select('name email level performance')
      .sort({ 'performance.averageScore': -1 });
    
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get question analytics
router.get('/analytics/questions', auth, adminAuth, async (req, res) => {
  try {
    const questions = await Question.find({ approved: true })
      .select('question course topic level usage')
      .sort({ 'usage.timesUsed': -1 });
    
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;