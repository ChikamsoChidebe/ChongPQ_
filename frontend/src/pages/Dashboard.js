import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box,
  AppBar,
  Toolbar,
  Avatar,
  Chip,
  LinearProgress,
  Paper,
  Badge,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  CircularProgress,
  Tooltip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { 
  School, 
  Quiz, 
  TrendingUp, 
  Psychology,
  Logout,
  Dashboard as DashboardIcon,
  Analytics,
  Help,
  Notifications,
  EmojiEvents,
  LocalFireDepartment,
  CalendarToday,
  BookmarkBorder,
  Speed,
  Star,
  Timeline,
  Assignment,
  CheckCircle,
  Schedule,
  TrendingDown
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [stats, setStats] = useState({});
  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [studyStreak, setStudyStreak] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [weeklyGoal, setWeeklyGoal] = useState({ target: 5, completed: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        fetchStats(),
        fetchRecentQuizzes(),
        fetchRecommendations(),
        fetchAchievements(),
        fetchNotifications()
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
    setLoading(false);
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/quiz/history');
      const quizzes = response.data;
      
      // Calculate study streak
      const today = new Date();
      let streak = 0;
      for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const hasQuizOnDate = quizzes.some(quiz => 
          new Date(quiz.createdAt).toDateString() === date.toDateString()
        );
        if (hasQuizOnDate) {
          streak++;
        } else if (i > 0) {
          break;
        }
      }
      setStudyStreak(streak);

      // Weekly goal progress
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      const weeklyQuizzes = quizzes.filter(quiz => 
        new Date(quiz.createdAt) >= weekStart
      );
      setWeeklyGoal(prev => ({ ...prev, completed: weeklyQuizzes.length }));

      setStats({
        totalQuizzes: quizzes.length,
        averageScore: user.performance?.averageScore || 0,
        strongTopics: user.performance?.strongTopics?.length || 0,
        weakTopics: user.performance?.weakTopics?.length || 0,
        thisWeekQuizzes: weeklyQuizzes.length,
        bestScore: Math.max(...quizzes.map(q => (q.score / q.totalQuestions) * 100), 0),
        totalTimeSpent: quizzes.length * 15 // Estimate 15 mins per quiz
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchRecentQuizzes = async () => {
    try {
      const response = await axios.get('/api/quiz/history');
      setRecentQuizzes(response.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching recent quizzes:', error);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const response = await axios.get('/api/ai/recommendations');
      setRecommendations(response.data.nextTopics || []);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const fetchAchievements = async () => {
    // Mock achievements based on user performance
    const mockAchievements = [
      { id: 1, title: 'First Quiz', description: 'Completed your first quiz', earned: stats.totalQuizzes > 0, icon: '🎯' },
      { id: 2, title: 'Quiz Master', description: 'Completed 10 quizzes', earned: stats.totalQuizzes >= 10, icon: '🏆' },
      { id: 3, title: 'High Scorer', description: 'Scored above 80%', earned: stats.averageScore >= 80, icon: '⭐' },
      { id: 4, title: 'Streak Champion', description: '7-day study streak', earned: studyStreak >= 7, icon: '🔥' },
      { id: 5, title: 'Subject Expert', description: 'Master 3 topics', earned: stats.strongTopics >= 3, icon: '🎓' }
    ];
    setAchievements(mockAchievements);
  };

  const fetchNotifications = async () => {
    // Mock notifications
    const mockNotifications = [
      { id: 1, message: 'New quiz available in Computer Science', time: '2 hours ago', type: 'info' },
      { id: 2, message: 'You achieved a 7-day study streak!', time: '1 day ago', type: 'success' },
      { id: 3, message: 'Weekly goal: 3/5 quizzes completed', time: '2 days ago', type: 'warning' }
    ];
    setNotifications(mockNotifications);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return (
      <Container sx={{ mt: 8, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading...</Typography>
      </Container>
    );
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Enhanced Header */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)' }}>
        <Toolbar>
          <School sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            ChongPQ - Bingham University
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {!isMobile && (
              <>
                <Button color="inherit" onClick={() => navigate('/dashboard')} startIcon={<DashboardIcon />}>
                  Dashboard
                </Button>
                <Button color="inherit" onClick={() => navigate('/quiz')} startIcon={<Quiz />}>
                  Quiz
                </Button>
                <Button color="inherit" onClick={() => navigate('/study-assistant')} startIcon={<Psychology />}>
                  AI Assistant
                </Button>
                <Button color="inherit" onClick={() => navigate('/analytics')} startIcon={<Analytics />}>
                  Analytics
                </Button>
              </>
            )}
            
            <IconButton color="inherit" onClick={() => setShowNotifications(true)}>
              <Badge badgeContent={notifications.length} color="error">
                <Notifications />
              </Badge>
            </IconButton>
            
            {(user.role === 'admin' || user.role === 'lecturer') && (
              <Button color="inherit" onClick={() => navigate('/admin')}>
                Admin
              </Button>
            )}
            <Button color="inherit" onClick={handleLogout} startIcon={<Logout />}>
              {isMobile ? '' : 'Logout'}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, mb: 8 }}>
        {/* Enhanced Welcome Section */}
        <Paper elevation={3} sx={{ 
          p: 4, 
          mb: 4, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          color: 'white',
          borderRadius: 3
        }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'white', color: 'primary.main', mr: 2, width: 60, height: 60 }}>
                  {user.name.charAt(0).toUpperCase()}
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Welcome back, {user.name}!
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9 }}>
                    {user.department} • {user.level} • {user.role}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body1" sx={{ opacity: 0.8 }}>
                Ready to continue your learning journey? You're doing great!
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                  <LocalFireDepartment sx={{ fontSize: 30, mr: 1 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                    {studyStreak}
                  </Typography>
                </Box>
                <Typography variant="body1">Day Study Streak</Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Enhanced Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 2, borderRadius: 3, height: '100%' }}>
              <CardContent>
                <Quiz sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  {stats.totalQuizzes || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Quizzes
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 2, borderRadius: 3, height: '100%' }}>
              <CardContent>
                <TrendingUp sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                  {Math.round(stats.averageScore || 0)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Average Score
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 2, borderRadius: 3, height: '100%' }}>
              <CardContent>
                <EmojiEvents sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                  {Math.round(stats.bestScore || 0)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Best Score
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={6} md={3}>
            <Card sx={{ textAlign: 'center', p: 2, borderRadius: 3, height: '100%' }}>
              <CardContent>
                <Schedule sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'info.main' }}>
                  {stats.totalTimeSpent || 0}m
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Time Studied
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Weekly Goal Progress */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Assignment sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Weekly Goal
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    {weeklyGoal.completed}/{weeklyGoal.target}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Quizzes this week
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(weeklyGoal.completed / weeklyGoal.target) * 100} 
                  sx={{ height: 8, borderRadius: 4, mb: 2 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {weeklyGoal.target - weeklyGoal.completed} more to reach your goal!
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
                  Quick Actions
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Button 
                      variant="contained" 
                      fullWidth
                      size="large" 
                      onClick={() => navigate('/quiz')}
                      startIcon={<Quiz />}
                      sx={{ py: 2, borderRadius: 2 }}
                    >
                      Start New Quiz
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button 
                      variant="outlined" 
                      fullWidth
                      onClick={() => navigate('/study-assistant')}
                      startIcon={<Psychology />}
                      sx={{ py: 1.5, borderRadius: 2 }}
                    >
                      AI Assistant
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button 
                      variant="outlined" 
                      fullWidth
                      onClick={() => navigate('/analytics')}
                      startIcon={<Analytics />}
                      sx={{ py: 1.5, borderRadius: 2 }}
                    >
                      Analytics
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Achievements */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <EmojiEvents sx={{ mr: 1, color: 'warning.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Achievements
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {achievements.filter(a => a.earned).slice(0, 3).map((achievement) => (
                    <Box key={achievement.id} sx={{ display: 'flex', alignItems: 'center', p: 1, bgcolor: 'success.light', borderRadius: 1 }}>
                      <Typography sx={{ mr: 1, fontSize: '1.2rem' }}>{achievement.icon}</Typography>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {achievement.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {achievement.description}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                  {achievements.filter(a => a.earned).length === 0 && (
                    <Typography color="text.secondary">
                      Complete quizzes to earn achievements!
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* AI Recommendations */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Psychology sx={{ mr: 1, color: 'info.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    AI Recommendations
                  </Typography>
                </Box>
                {recommendations.length > 0 ? (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {recommendations.slice(0, 4).map((topic, index) => (
                      <Chip 
                        key={index} 
                        label={topic} 
                        variant="outlined" 
                        sx={{ alignSelf: 'flex-start' }}
                        icon={<BookmarkBorder />}
                      />
                    ))}
                  </Box>
                ) : (
                  <Typography color="text.secondary">
                    Take a quiz to get personalized recommendations!
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Timeline sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Recent Quiz Activity
                  </Typography>
                </Box>
                {recentQuizzes.length > 0 ? (
                  <Grid container spacing={2}>
                    {recentQuizzes.map((quiz, index) => (
                      <Grid item xs={12} md={6} key={index}>
                        <Paper sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                {quiz.topic || 'General Quiz'}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {new Date(quiz.createdAt).toLocaleDateString()}
                              </Typography>
                            </Box>
                            <Box sx={{ textAlign: 'right' }}>
                              <Typography variant="h6" color="primary">
                                {quiz.score}/{quiz.totalQuestions}
                              </Typography>
                              <LinearProgress 
                                variant="determinate" 
                                value={(quiz.score / quiz.totalQuestions) * 100} 
                                sx={{ width: 80, height: 6, borderRadius: 3 }}
                              />
                            </Box>
                          </Box>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Typography color="text.secondary">
                    No recent quiz activity. Start your first quiz!
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Notifications Dialog */}
      <Dialog open={showNotifications} onClose={() => setShowNotifications(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Notifications</DialogTitle>
        <DialogContent>
          <List>
            {notifications.map((notification) => (
              <React.Fragment key={notification.id}>
                <ListItem>
                  <ListItemIcon>
                    <Notifications color={notification.type === 'success' ? 'success' : notification.type === 'warning' ? 'warning' : 'info'} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={notification.message}
                    secondary={notification.time}
                  />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Dashboard;