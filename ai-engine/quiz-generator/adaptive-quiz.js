const generateAdaptiveQuiz = (userHistory, difficulty, topic, count = 10) => {
  const weights = {
    unseen: 0.4,
    incorrect: 0.3,
    difficulty: 0.2,
    topic: 0.1
  };

  return {
    selectQuestions: (questions) => {
      return questions
        .map(q => ({ ...q, score: calculateScore(q, userHistory, weights) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, count);
    }
  };
};

const calculateScore = (question, history, weights) => {
  let score = 0;
  
  // Prioritize unseen questions
  if (!history.seenQuestions.includes(question._id)) {
    score += weights.unseen;
  }
  
  // Prioritize previously incorrect questions
  if (history.incorrectQuestions.includes(question._id)) {
    score += weights.incorrect;
  }
  
  return score;
};

module.exports = { generateAdaptiveQuiz };