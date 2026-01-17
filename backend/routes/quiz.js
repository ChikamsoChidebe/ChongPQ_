const express = require('express');
const Question = require('../models/Question');
const Quiz = require('../models/Quiz');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Generate AI-powered quiz
router.post('/generate', auth, async (req, res) => {
  try {
    const { course, topic, level, count = 10, difficulty } = req.body;
    const userId = req.user._id;

    // Get user performance data
    const userQuizzes = await Quiz.find({ student: userId }).populate('questions.question');
    
    // AI logic for question selection
    const filter = { approved: true };
    if (course) filter.course = course;
    if (topic) filter.topic = topic;
    if (level) filter.level = level;
    if (difficulty) filter.difficulty = difficulty;

    // Adaptive selection based on user performance
    let questions = await Question.find(filter).limit(count * 2);
    
    // Simple AI: prioritize questions user hasn't seen or got wrong
    const seenQuestions = userQuizzes.flatMap(quiz => 
      quiz.questions.map(q => q.question._id.toString())
    );
    
    const unseenQuestions = questions.filter(q => 
      !seenQuestions.includes(q._id.toString())
    );
    
    const selectedQuestions = unseenQuestions.slice(0, count);
    
    // If not enough unseen questions, fill with seen ones
    if (selectedQuestions.length < count) {
      const additionalQuestions = questions
        .filter(q => !selectedQuestions.includes(q))
        .slice(0, count - selectedQuestions.length);
      selectedQuestions.push(...additionalQuestions);
    }

    res.json({ questions: selectedQuestions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit quiz
router.post('/submit', auth, async (req, res) => {
  try {
    const { questions, answers, course, topic, level, timeSpent } = req.body;
    
    let score = 0;
    const quizQuestions = [];
    
    for (let i = 0; i < questions.length; i++) {
      const question = await Question.findById(questions[i]);
      const isCorrect = question.correctAnswer === answers[i];
      if (isCorrect) score++;
      
      quizQuestions.push({
        question: questions[i],
        selectedAnswer: answers[i],
        isCorrect,
        timeSpent: timeSpent[i] || 0
      });
      
      // Update question usage stats
      question.usage.timesUsed++;
      if (isCorrect) {
        question.usage.correctRate = 
          (question.usage.correctRate * (question.usage.timesUsed - 1) + 1) / question.usage.timesUsed;
      } else {
        question.usage.correctRate = 
          (question.usage.correctRate * (question.usage.timesUsed - 1)) / question.usage.timesUsed;
      }
      await question.save();
    }

    // AI recommendations
    const aiRecommendations = generateRecommendations(score, questions.length, topic);

    const quiz = new Quiz({
      student: req.user._id,
      questions: quizQuestions,
      course,
      topic,
      level,
      score,
      totalQuestions: questions.length,
      completedAt: new Date(),
      aiRecommendations
    });

    await quiz.save();

    // Update user performance
    await updateUserPerformance(req.user._id, score, questions.length, topic);

    res.json({ quiz, score, percentage: (score / questions.length) * 100 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user quiz history
router.get('/history', auth, async (req, res) => {
  try {
    const quizzes = await Quiz.find({ student: req.user._id })
      .populate('questions.question', 'question course topic')
      .sort({ createdAt: -1 });
    
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

function generateRecommendations(score, total, topic) {
  const percentage = (score / total) * 100;
  
  if (percentage >= 80) {
    return {
      nextTopics: [`Advanced ${topic}`, `${topic} Applications`],
      studyPlan: 'Excellent work! Ready for advanced topics.',
      weakAreas: []
    };
  } else if (percentage >= 60) {
    return {
      nextTopics: [`${topic} Practice`, `Related ${topic} Concepts`],
      studyPlan: 'Good progress. Focus on practice problems.',
      weakAreas: [topic]
    };
  } else {
    return {
      nextTopics: [`${topic} Fundamentals`, `Basic ${topic}`],
      studyPlan: 'Review fundamentals before advancing.',
      weakAreas: [topic, `${topic} Basics`]
    };
  }
}

async function updateUserPerformance(userId, score, total, topic) {
  const user = await User.findById(userId);
  const percentage = (score / total) * 100;
  
  user.performance.totalQuizzes++;
  user.performance.averageScore = 
    (user.performance.averageScore * (user.performance.totalQuizzes - 1) + percentage) / 
    user.performance.totalQuizzes;
  
  if (percentage >= 70 && !user.performance.strongTopics.includes(topic)) {
    user.performance.strongTopics.push(topic);
  } else if (percentage < 50 && !user.performance.weakTopics.includes(topic)) {
    user.performance.weakTopics.push(topic);
  }
  
  await user.save();
}

module.exports = router;