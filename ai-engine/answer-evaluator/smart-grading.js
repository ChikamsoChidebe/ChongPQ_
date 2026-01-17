const evaluateAnswer = (question, userAnswer, timeSpent) => {
  const isCorrect = question.correctAnswer === userAnswer;
  
  // Calculate confidence score based on time spent
  const avgTime = 30; // seconds
  const timeScore = Math.max(0, 1 - Math.abs(timeSpent - avgTime) / avgTime);
  
  return {
    isCorrect,
    confidence: isCorrect ? timeScore : 0,
    feedback: generateFeedback(question, userAnswer, isCorrect),
    points: calculatePoints(isCorrect, timeScore)
  };
};

const generateFeedback = (question, userAnswer, isCorrect) => {
  if (isCorrect) {
    return "Correct! " + (question.explanation || "Well done!");
  }
  
  return `Incorrect. The correct answer is option ${question.correctAnswer + 1}. ${question.explanation || ''}`;
};

const calculatePoints = (isCorrect, timeScore) => {
  if (!isCorrect) return 0;
  
  // Bonus points for quick correct answers
  return Math.round(100 + (timeScore * 50));
};

const analyzePerformance = (results) => {
  const total = results.length;
  const correct = results.filter(r => r.isCorrect).length;
  const avgConfidence = results.reduce((sum, r) => sum + r.confidence, 0) / total;
  
  return {
    accuracy: (correct / total) * 100,
    confidence: avgConfidence * 100,
    totalPoints: results.reduce((sum, r) => sum + r.points, 0),
    recommendation: correct / total > 0.8 ? 'advance' : 'review'
  };
};

module.exports = { evaluateAnswer, analyzePerformance };