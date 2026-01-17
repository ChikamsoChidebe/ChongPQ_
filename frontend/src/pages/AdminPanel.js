import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  Button, 
  TextField, 
  Grid,
  Box,
  AppBar,
  Toolbar,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert
} from '@mui/material';
import { 
  School, 
  Upload, 
  People, 
  Quiz, 
  CheckCircle,
  Pending,
  Dashboard as DashboardIcon,
  Analytics,
  Home
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminPanel = () => {
  const [stats, setStats] = useState({});
  const [file, setFile] = useState(null);
  const [pendingQuestions, setPendingQuestions] = useState([]);
  const [users, setUsers] = useState([]);
  const [uploadDialog, setUploadDialog] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && (user.role === 'admin' || user.role === 'lecturer')) {
      fetchStats();
      fetchPendingQuestions();
      fetchUsers();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchPendingQuestions = async () => {
    try {
      const response = await axios.get('/api/admin/pending-questions');
      setPendingQuestions(response.data);
    } catch (error) {
      console.error('Error fetching pending questions:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/admin/analytics/users');
      setUsers(response.data.slice(0, 10)); // Top 10 users
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleFileUpload = async () => {
    if (!file) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await axios.post('/api/admin/upload-questions', formData);
      setUploadResult(response.data);
      setUploadDialog(false);
      fetchStats();
      alert('Questions uploaded successfully!');
    } catch (error) {
      alert('Upload failed: ' + (error.response?.data?.message || 'Unknown error'));
    }
    setLoading(false);
  };

  const approveQuestion = async (questionId, approved) => {
    try {
      await axios.patch(`/api/admin/questions/${questionId}/approve`, { approved });
      fetchPendingQuestions();
      fetchStats();
    } catch (error) {
      console.error('Error approving question:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user || (user.role !== 'admin' && user.role !== 'lecturer')) {
    return (
      <Container sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h4">Access Denied</Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          You need admin or lecturer privileges to access this page.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/dashboard')} sx={{ mt: 2 }}>
          Go to Dashboard
        </Button>
      </Container>
    );
  }

  return (
    <Box>
      {/* Header */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)' }}>
        <Toolbar>
          <School sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            ChongPQ Admin Panel - Bingham University
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button color="inherit" onClick={() => navigate('/dashboard')} startIcon={<Home />}>
              Dashboard
            </Button>
            <Button color="inherit" onClick={() => navigate('/analytics')} startIcon={<Analytics />}>
              Analytics
            </Button>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, mb: 8 }}>
        {/* Welcome Section */}
        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
            Welcome to Admin Panel, {user.name}
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Manage questions, monitor student progress, and maintain the ChongPQ system
          </Typography>
        </Paper>

        {/* Stats Dashboard */}
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
          System Overview
        </Typography>
        
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} md={3}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <CardContent>
                <Quiz sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  {stats.totalQuestions || 0}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Total Questions
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <CardContent>
                <People sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                  {stats.totalUsers || 0}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Active Students
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <CardContent>
                <DashboardIcon sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'info.main' }}>
                  {stats.totalQuizzes || 0}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Quizzes Taken
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <CardContent>
                <Pending sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                  {stats.pendingQuestions || 0}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Pending Approval
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Question Management */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Question Management
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Upload and manage questions for the ChongPQ system
                </Typography>
                
                <Button 
                  variant="contained" 
                  startIcon={<Upload />}
                  onClick={() => setUploadDialog(true)}
                  sx={{ mb: 2, mr: 2 }}
                >
                  Bulk Upload CSV
                </Button>
                
                <Button 
                  variant="outlined" 
                  onClick={() => navigate('/admin/questions')}
                >
                  Manage Questions
                </Button>
                
                {uploadResult && (
                  <Alert severity="success" sx={{ mt: 2 }}>
                    {uploadResult.message}
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Recent Activity
                </Typography>
                {stats.recentActivity?.length > 0 ? (
                  stats.recentActivity.slice(0, 5).map((activity, index) => (
                    <Box key={index} sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="body1">
                        {activity.student?.name} completed a quiz
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Score: {activity.score}/{activity.totalQuestions} • 
                        {new Date(activity.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                  ))
                ) : (
                  <Typography color="text.secondary">
                    No recent activity
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Pending Questions */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Questions Pending Approval ({pendingQuestions.length})
                </Typography>
                {pendingQuestions.length > 0 ? (
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Question</TableCell>
                          <TableCell>Course</TableCell>
                          <TableCell>Topic</TableCell>
                          <TableCell>Level</TableCell>
                          <TableCell>Created By</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {pendingQuestions.slice(0, 10).map((question) => (
                          <TableRow key={question._id}>
                            <TableCell sx={{ maxWidth: 300 }}>
                              {question.question.substring(0, 100)}...
                            </TableCell>
                            <TableCell>{question.course}</TableCell>
                            <TableCell>{question.topic}</TableCell>
                            <TableCell>
                              <Chip label={question.level} size="small" />
                            </TableCell>
                            <TableCell>{question.createdBy?.name}</TableCell>
                            <TableCell>
                              <Button 
                                size="small" 
                                color="success"
                                onClick={() => approveQuestion(question._id, true)}
                                sx={{ mr: 1 }}
                              >
                                Approve
                              </Button>
                              <Button 
                                size="small" 
                                color="error"
                                onClick={() => approveQuestion(question._id, false)}
                              >
                                Reject
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography color="text.secondary">
                    No questions pending approval
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Top Performing Students */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Top Performing Students
                </Typography>
                {users.length > 0 ? (
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Name</TableCell>
                          <TableCell>Email</TableCell>
                          <TableCell>Level</TableCell>
                          <TableCell>Department</TableCell>
                          <TableCell>Average Score</TableCell>
                          <TableCell>Total Quizzes</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {users.map((student) => (
                          <TableRow key={student._id}>
                            <TableCell>{student.name}</TableCell>
                            <TableCell>{student.email}</TableCell>
                            <TableCell>
                              <Chip label={student.level} size="small" />
                            </TableCell>
                            <TableCell>{student.department}</TableCell>
                            <TableCell>
                              <Chip 
                                label={`${Math.round(student.performance?.averageScore || 0)}%`}
                                color={student.performance?.averageScore >= 70 ? 'success' : 'warning'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell>{student.performance?.totalQuizzes || 0}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography color="text.secondary">
                    No student data available
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Upload Dialog */}
      <Dialog open={uploadDialog} onClose={() => setUploadDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Upload Questions (CSV Format)</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Upload a CSV file with columns: question, option1, option2, option3, option4, correctAnswer, explanation, course, topic, level, difficulty
          </Typography>
          <TextField
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            fullWidth
            inputProps={{ accept: '.csv' }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUploadDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleFileUpload} 
            variant="contained" 
            disabled={!file || loading}
          >
            {loading ? 'Uploading...' : 'Upload'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPanel;