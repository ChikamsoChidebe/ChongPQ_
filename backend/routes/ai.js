const express = require('express');
const { generateSmartQuiz, getPersonalizedRecommendations } = require('../controllers/aiController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Generate AI-powered quiz
router.post('/generate-quiz', auth, generateSmartQuiz);

// Get personalized study recommendations
router.get('/recommendations', auth, getPersonalizedRecommendations);

// AI study assistant endpoint
router.post('/study-help', auth, async (req, res) => {
  try {
    const { question, topic } = req.body;
    
    // Simple AI response (can be enhanced with OpenAI API)
    const responses = {
      'explain': `Here's an explanation of ${topic}: This topic covers fundamental concepts...`,
      'practice': `Here are practice problems for ${topic}: 1. Try solving... 2. Consider...`,
      'summary': `Summary of ${topic}: Key points include...`
    };
    
    const responseType = question.toLowerCase().includes('explain') ? 'explain' :
                        question.toLowerCase().includes('practice') ? 'practice' : 'summary';
    
    res.json({ 
      response: responses[responseType],
      suggestions: [`Study more about ${topic}`, `Take a quiz on ${topic}`, `Review related concepts`]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;