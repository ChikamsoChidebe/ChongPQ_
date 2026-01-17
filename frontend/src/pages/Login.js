import React, { useState } from 'react';
import { 
  Container, 
  Paper, 
  TextField, 
  Button, 
  Typography, 
  Box,
  Grid,
  Card,
  CardContent,
  InputAdornment,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery,
  Fade,
  Slide
} from '@mui/material';
import { 
  School, 
  Email, 
  Lock, 
  Visibility, 
  VisibilityOff,
  LoginOutlined,
  PersonAdd,
  Home
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (error) {
      setError('Invalid credentials. Please check your email and password.');
    }
    setLoading(false);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      py: { xs: 2, md: 4 }
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Side - Branding (Hidden on mobile) */}
          {!isMobile && (
            <Grid item md={6}>
              <Slide direction="right" in={true} timeout={800}>
                <Box sx={{ color: 'white', pr: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <School sx={{ fontSize: 60, mr: 2 }} />
                    <Box>
                      <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                        ChongPQ
                      </Typography>
                      <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        Bingham University
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3 }}>
                    Welcome Back!
                  </Typography>
                  
                  <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                    Access your personalized learning dashboard and continue your academic journey with AI-powered quizzes.
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Card sx={{ bgcolor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
                        <CardContent sx={{ textAlign: 'center', color: 'white' }}>
                          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>10K+</Typography>
                          <Typography variant="body2">Questions Available</Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Card sx={{ bgcolor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
                        <CardContent sx={{ textAlign: 'center', color: 'white' }}>
                          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>500+</Typography>
                          <Typography variant="body2">Active Students</Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  </Grid>
                </Box>
              </Slide>
            </Grid>
          )}
          
          {/* Right Side - Login Form */}
          <Grid item xs={12} md={6}>
            <Fade in={true} timeout={1000}>
              <Paper 
                elevation={24} 
                sx={{ 
                  p: { xs: 3, sm: 4, md: 5 },
                  borderRadius: 3,
                  backdropFilter: 'blur(20px)',
                  bgcolor: 'rgba(255,255,255,0.95)'
                }}
              >
                {/* Mobile Header */}
                {isMobile && (
                  <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <School sx={{ fontSize: 50, color: 'primary.main', mb: 2 }} />
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      ChongPQ
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      Bingham University
                    </Typography>
                  </Box>
                )}
                
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                    Sign In
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Access your learning dashboard
                  </Typography>
                </Box>

                {error && (
                  <Paper 
                    sx={{ 
                      p: 2, 
                      mb: 3, 
                      bgcolor: 'error.light', 
                      color: 'error.contrastText',
                      borderRadius: 2
                    }}
                  >
                    <Typography variant="body2">{error}</Typography>
                  </Paper>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    margin="normal"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover fieldset': {
                          borderColor: 'primary.main',
                        },
                      },
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    margin="normal"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover fieldset': {
                          borderColor: 'primary.main',
                        },
                      },
                    }}
                  />
                  
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={loading}
                    startIcon={<LoginOutlined />}
                    sx={{ 
                      mt: 3, 
                      mb: 2,
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
                      }
                    }}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>
                </Box>
                
                <Divider sx={{ my: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Demo Accounts
                  </Typography>
                </Divider>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setEmail('student@deanham.edu');
                      setPassword('password123');
                    }}
                    sx={{ 
                      py: 1,
                      borderRadius: 2,
                      textTransform: 'none',
                      justifyContent: 'flex-start'
                    }}
                  >
                    👨‍🎓 Student Demo: student@deanham.edu
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setEmail('lecturer@deanham.edu');
                      setPassword('password123');
                    }}
                    sx={{ 
                      py: 1,
                      borderRadius: 2,
                      textTransform: 'none',
                      justifyContent: 'flex-start'
                    }}
                  >
                    👨‍🏫 Lecturer Demo: lecturer@deanham.edu
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    size="small"
                    onClick={() => {
                      setEmail('admin@deanham.edu');
                      setPassword('password123');
                    }}
                    sx={{ 
                      py: 1,
                      borderRadius: 2,
                      textTransform: 'none',
                      justifyContent: 'flex-start'
                    }}
                  >
                    👨‍💼 Admin Demo: admin@deanham.edu
                  </Button>
                </Box>
                
                <Divider sx={{ my: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    New to ChongPQ?
                  </Typography>
                </Divider>
                
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => navigate('/register')}
                    startIcon={<PersonAdd />}
                    sx={{ 
                      py: 1.2,
                      borderRadius: 2,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                      }
                    }}
                  >
                    Create Account
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="text"
                    onClick={() => navigate('/')}
                    startIcon={<Home />}
                    sx={{ 
                      py: 1.2,
                      borderRadius: 2
                    }}
                  >
                    Back to Home
                  </Button>
                </Box>
                
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    Need help? Contact support@chongpq.edu.ng
                  </Typography>
                </Box>
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Login;