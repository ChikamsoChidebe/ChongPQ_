const generateRecommendations = (userPerformance, quizResults) => {
  const { score, totalQuestions, topic, level } = quizResults;
  const percentage = (score / totalQuestions) * 100;
  
  if (percentage >= 80) {
    return {
      nextTopics: [`Advanced ${topic}`, `${topic} Applications`],
      studyPlan: 'Excellent! Ready for advanced concepts.',
      difficulty: 'increase'
    };
  } else if (percentage >= 60) {
    return {
      nextTopics: [`${topic} Practice`, `Related Concepts`],
      studyPlan: 'Good progress. Focus on practice problems.',
      difficulty: 'maintain'
    };
  } else {
    return {
      nextTopics: [`${topic} Fundamentals`, `Basic ${topic}`],
      studyPlan: 'Review fundamentals before advancing.',
      difficulty: 'decrease'
    };
  }
};

const getWeakAreas = (userHistory) => {
  return userHistory
    .filter(quiz => quiz.score / quiz.totalQuestions < 0.6)
    .map(quiz => quiz.topic)
    .reduce((acc, topic) => {
      acc[topic] = (acc[topic] || 0) + 1;
      return acc;
    }, {});
};

module.exports = { generateRecommendations, getWeakAreas };