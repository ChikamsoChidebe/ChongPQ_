import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Radio, 
  RadioGroup, 
  FormControlLabel,
  Box,
  AppBar,
  Toolbar,
  LinearProgress,
  Paper,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { 
  School, 
  Timer, 
  CheckCircle, 
  Cancel,
  Psychology,
  TrendingUp,
  Home
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizConfig, setQuizConfig] = useState({
    course: '',
    topic: '',
    level: '',
    count: 10
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            submitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizStarted, timeLeft]);

  const generateQuiz = async () => {
    setLoading(true);
    try {
      const response = await axios.post('/api/quiz/generate', {
        ...quizConfig,
        count: parseInt(quizConfig.count)
      });
      setQuestions(response.data.questions);
      setQuizStarted(true);
      setTimeLeft(1800); // Reset timer
    } catch (error) {
      console.error('Error generating quiz:', error);
    }
    setLoading(false);
  };

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [currentQ]: parseInt(value) });
  };

  const submitQuiz = async () => {
    try {
      const response = await axios.post('/api/quiz/submit', {
        questions: questions.map(q => q._id),
        answers: Object.values(answers),
        course: quizConfig.course,
        topic: quizConfig.topic,
        level: quizConfig.level,
        timeSpent: Array(questions.length).fill(30)
      });
      setResult(response.data);
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return (
      <Container sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h4">Please login to take quizzes</Typography>
        <Button variant="contained" onClick={() => navigate('/login')} sx={{ mt: 2 }}>
          Login
        </Button>
      </Container>
    );
  }

  // Quiz Results Screen
  if (result) {
    const percentage = (result.score / questions.length) * 100;
    return (
      <Box>
        <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)' }}>
          <Toolbar>
            <School sx={{ mr: 2 }} />
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              ChongPQ - Quiz Results
            </Typography>
            <Button color="inherit" onClick={() => navigate('/dashboard')} startIcon={<Home />}>
              Dashboard
            </Button>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 4 }}>
          <Paper elevation={3} sx={{ p: 4, textAlign: 'center', mb: 4 }}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2, color: percentage >= 70 ? 'success.main' : 'warning.main' }}>
              Quiz Complete!
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              {percentage >= 70 ? 
                <CheckCircle sx={{ fontSize: 80, color: 'success.main' }} /> : 
                <Cancel sx={{ fontSize: 80, color: 'warning.main' }} />
              }
            </Box>
            <Typography variant="h4" sx={{ mb: 2 }}>
              Score: {result.score}/{questions.length}
            </Typography>
            <Typography variant="h5" sx={{ mb: 3, color: percentage >= 70 ? 'success.main' : 'warning.main' }}>
              {percentage.toFixed(1)}%
            </Typography>
            
            <LinearProgress 
              variant="determinate" 
              value={percentage} 
              sx={{ height: 10, borderRadius: 5, mb: 3 }}
            />
            
            {result.quiz?.aiRecommendations && (
              <Box sx={{ mt: 4, textAlign: 'left' }}>
                <Typography variant="h6" gutterBottom>
                  AI Recommendations:
                </Typography>
                <Typography paragraph>
                  {result.quiz.aiRecommendations.studyPlan}
                </Typography>
                {result.quiz.aiRecommendations.nextTopics?.length > 0 && (
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Suggested Next Topics:
                    </Typography>
                    {result.quiz.aiRecommendations.nextTopics.map((topic, index) => (
                      <Chip key={index} label={topic} sx={{ mr: 1, mb: 1 }} />
                    ))}
                  </Box>
                )}
              </Box>
            )}
            
            <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button 
                variant="contained" 
                onClick={() => window.location.reload()}
                startIcon={<Psychology />}
              >
                Take Another Quiz
              </Button>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/analytics')}
                startIcon={<TrendingUp />}
              >
                View Analytics
              </Button>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/dashboard')}
                startIcon={<Home />}
              >
                Dashboard
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  }

  // Quiz Configuration Screen
  if (!quizStarted) {
    return (
      <Box>
        <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)' }}>
          <Toolbar>
            <School sx={{ mr: 2 }} />
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              ChongPQ - Quiz Setup
            </Typography>
            <Button color="inherit" onClick={() => navigate('/dashboard')} startIcon={<Home />}>
              Dashboard
            </Button>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        <Container sx={{ mt: 4 }}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
              Configure Your Quiz
            </Typography>
            <Typography variant="body1" sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}>
              Customize your learning experience with AI-powered question selection
            </Typography>
            
            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Course (Optional)</InputLabel>
                <Select
                  value={quizConfig.course}
                  onChange={(e) => setQuizConfig({...quizConfig, course: e.target.value})}
                  label="Course (Optional)"
                >
                  <MenuItem value="">Any Course</MenuItem>
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Mathematics">Mathematics</MenuItem>
                  <MenuItem value="Physics">Physics</MenuItem>
                  <MenuItem value="Chemistry">Chemistry</MenuItem>
                  <MenuItem value="Biology">Biology</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth margin="normal">
                <InputLabel>Topic (Optional)</InputLabel>
                <Select
                  value={quizConfig.topic}
                  onChange={(e) => setQuizConfig({...quizConfig, topic: e.target.value})}
                  label="Topic (Optional)"
                >
                  <MenuItem value="">Any Topic</MenuItem>
                  <MenuItem value="Programming">Programming</MenuItem>
                  <MenuItem value="Data Structures">Data Structures</MenuItem>
                  <MenuItem value="Algorithms">Algorithms</MenuItem>
                  <MenuItem value="Database">Database</MenuItem>
                  <MenuItem value="Networking">Networking</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth margin="normal">
                <InputLabel>Level (Optional)</InputLabel>
                <Select
                  value={quizConfig.level}
                  onChange={(e) => setQuizConfig({...quizConfig, level: e.target.value})}
                  label="Level (Optional)"
                >
                  <MenuItem value="">Any Level</MenuItem>
                  <MenuItem value="100L">100L</MenuItem>
                  <MenuItem value="200L">200L</MenuItem>
                  <MenuItem value="300L">300L</MenuItem>
                  <MenuItem value="400L">400L</MenuItem>
                  <MenuItem value="500L">500L</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl fullWidth margin="normal">
                <InputLabel>Number of Questions</InputLabel>
                <Select
                  value={quizConfig.count}
                  onChange={(e) => setQuizConfig({...quizConfig, count: e.target.value})}
                  label="Number of Questions"
                >
                  <MenuItem value={5}>5 Questions (Quick)</MenuItem>
                  <MenuItem value={10}>10 Questions (Standard)</MenuItem>
                  <MenuItem value={15}>15 Questions (Extended)</MenuItem>
                  <MenuItem value={20}>20 Questions (Comprehensive)</MenuItem>
                </Select>
              </FormControl>
              
              <Box sx={{ textAlign: 'center', mt: 4 }}>
                <Button 
                  variant="contained" 
                  size="large" 
                  onClick={generateQuiz}
                  disabled={loading}
                  sx={{ px: 6, py: 2, fontSize: '1.1rem' }}
                >
                  {loading ? 'Generating Quiz...' : 'Start Quiz'}
                </Button>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  }

  // Quiz Taking Screen
  if (questions.length === 0) {
    return (
      <Container sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h4">Loading quiz...</Typography>
      </Container>
    );
  }

  const question = questions[currentQ];
  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <Box>
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)' }}>
        <Toolbar>
          <School sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            ChongPQ - Quiz in Progress
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Timer sx={{ color: timeLeft < 300 ? 'error.main' : 'inherit' }} />
            <Typography variant="h6" sx={{ color: timeLeft < 300 ? 'error.main' : 'inherit' }}>
              {formatTime(timeLeft)}
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Question {currentQ + 1} of {questions.length}
            </Typography>
            <LinearProgress variant="determinate" value={progress} sx={{ height: 8, borderRadius: 4 }} />
          </Box>
          
          <Typography variant="h5" sx={{ mb: 4, fontWeight: 'medium' }}>
            {question.question}
          </Typography>
          
          <RadioGroup 
            value={answers[currentQ] || ''} 
            onChange={(e) => handleAnswer(e.target.value)}
            sx={{ mb: 4 }}
          >
            {question.options.map((option, index) => (
              <FormControlLabel 
                key={index} 
                value={index} 
                control={<Radio />} 
                label={
                  <Typography variant="body1" sx={{ py: 1 }}>
                    {option}
                  </Typography>
                }
                sx={{ 
                  mb: 1, 
                  p: 2, 
                  border: '1px solid #e0e0e0', 
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'grey.50' }
                }}
              />
            ))}
          </RadioGroup>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button 
              onClick={() => setCurrentQ(currentQ - 1)} 
              disabled={currentQ === 0}
              variant="outlined"
            >
              Previous
            </Button>
            
            <Chip 
              label={`${Object.keys(answers).length}/${questions.length} answered`}
              color={Object.keys(answers).length === questions.length ? 'success' : 'default'}
            />
            
            {currentQ < questions.length - 1 ? (
              <Button 
                onClick={() => setCurrentQ(currentQ + 1)} 
                disabled={!answers.hasOwnProperty(currentQ)}
                variant="contained"
              >
                Next
              </Button>
            ) : (
              <Button 
                onClick={submitQuiz} 
                variant="contained" 
                color="success"
                disabled={Object.keys(answers).length !== questions.length}
                sx={{ px: 4 }}
              >
                Submit Quiz
              </Button>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Quiz;