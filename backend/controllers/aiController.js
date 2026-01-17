const { generateAdaptiveQuiz } = require('../../ai-engine/quiz-generator/adaptive-quiz');
const { generateRecommendations } = require('../../ai-engine/recommendation-engine/study-recommendations');
const { evaluateAnswer } = require('../../ai-engine/answer-evaluator/smart-grading');
const Question = require('../models/Question');
const Quiz = require('../models/Quiz');

const generateSmartQuiz = async (req, res) => {
  try {
    const { userId, course, topic, level, difficulty, count = 10 } = req.body;
    
    // Get user history
    const userQuizzes = await Quiz.find({ student: userId })
      .populate('questions.question');
    
    const userHistory = {
      seenQuestions: userQuizzes.flatMap(q => q.questions.map(qu => qu.question._id)),
      incorrectQuestions: userQuizzes.flatMap(q => 
        q.questions.filter(qu => !qu.isCorrect).map(qu => qu.question._id)
      )
    };
    
    // Get available questions
    const filter = { approved: true };
    if (course) filter.course = course;
    if (topic) filter.topic = topic;
    if (level) filter.level = level;
    if (difficulty) filter.difficulty = difficulty;
    
    const availableQuestions = await Question.find(filter);
    
    // Use AI to select best questions
    const quizGenerator = generateAdaptiveQuiz(userHistory, difficulty, topic, count);
    const selectedQuestions = quizGenerator.selectQuestions(availableQuestions);
    
    res.json({ questions: selectedQuestions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPersonalizedRecommendations = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const recentQuizzes = await Quiz.find({ student: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('questions.question');
    
    if (recentQuizzes.length === 0) {
      return res.json({
        recommendations: ['Start with basic topics', 'Take your first quiz'],
        studyPlan: 'Begin your learning journey!'
      });
    }
    
    const latestQuiz = recentQuizzes[0];
    const recommendations = generateRecommendations(
      req.user.performance,
      {
        score: latestQuiz.score,
        totalQuestions: latestQuiz.totalQuestions,
        topic: latestQuiz.topic,
        level: latestQuiz.level
      }
    );
    
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  generateSmartQuiz,
  getPersonalizedRecommendations
};