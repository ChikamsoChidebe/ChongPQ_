import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Grid, 
  Card, 
  CardContent,
  AppBar,
  Toolbar,
  Paper,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { 
  School, 
  Quiz, 
  Analytics, 
  Psychology, 
  Security,
  Speed,
  Groups,
  TrendingUp,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setAnchorEl(null);
  };

  const features = [
    {
      icon: <Psychology color="primary" sx={{ fontSize: 40 }} />,
      title: 'AI-Powered Learning',
      description: 'Advanced AI algorithms adapt to your learning style and provide personalized quiz experiences.'
    },
    {
      icon: <Quiz color="primary" sx={{ fontSize: 40 }} />,
      title: 'Smart Question Bank',
      description: 'Comprehensive question database covering all academic levels from 100L to 500L across multiple departments.'
    },
    {
      icon: <Analytics color="primary" sx={{ fontSize: 40 }} />,
      title: 'Performance Analytics',
      description: 'Detailed insights into your academic progress with visual charts and improvement recommendations.'
    },
    {
      icon: <Speed color="primary" sx={{ fontSize: 40 }} />,
      title: 'Adaptive Testing',
      description: 'Dynamic difficulty adjustment based on your performance to optimize learning outcomes.'
    },
    {
      icon: <Security color="primary" sx={{ fontSize: 40 }} />,
      title: 'Secure Platform',
      description: 'Enterprise-grade security with role-based access control for students, lecturers, and administrators.'
    },
    {
      icon: <Groups color="primary" sx={{ fontSize: 40 }} />,
      title: 'Collaborative Learning',
      description: 'Connect with peers, share knowledge, and learn together in a supportive academic environment.'
    }
  ];

  const stats = [
    { number: '9,000+', label: 'Questions Available' },
    { number: '500+', label: 'Active Students' },
    { number: '50+', label: 'Courses Covered' },
    { number: '95%', label: 'Success Rate' }
  ];

  return (
    <Box>
      {/* Header */}
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)' }}>
        <Toolbar>
          <School sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', fontSize: { xs: '1rem', sm: '1.25rem' } }}>
            ChongPQ - Bingham University
          </Typography>
          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                onClick={handleMenuOpen}
                edge="end"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <MenuItem onClick={() => handleNavigation('/login')}>Login</MenuItem>
                <MenuItem onClick={() => handleNavigation('/register')}>Register</MenuItem>
              </Menu>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button color="inherit" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate('/register')}>
                Register
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 12,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
            Welcome to ChongPQ
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Bingham University's Premier AI-Powered Question Bank System
          </Typography>
          <Typography variant="h6" sx={{ mb: 6, maxWidth: 800, mx: 'auto', opacity: 0.8 }}>
            Revolutionizing academic excellence through intelligent learning, adaptive testing, 
            and personalized study experiences for every Bingham University student.
          </Typography>
          
          <Button 
            variant="contained" 
            size="large" 
            onClick={() => navigate('/register')}
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main',
              px: 6,
              py: 1.5,
              fontSize: '1.1rem',
              '&:hover': { bgcolor: 'grey.100' }
            }}
          >
            Get Started Free
          </Button>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Paper elevation={3} sx={{ p: 3, textAlign: 'center', height: '100%' }}>
                <Typography variant="h3" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {stat.number}
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Features Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
            Why Choose ChongPQ?
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 8, maxWidth: 600, mx: 'auto' }}>
            Experience the future of academic learning with our cutting-edge AI technology 
            designed specifically for Bingham University students.
          </Typography>
          
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Academic Levels Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h3" align="center" gutterBottom sx={{ fontWeight: 'bold', mb: 2 }}>
          Comprehensive Academic Coverage
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
          Supporting all academic levels at Bingham University
        </Typography>
        
        <Grid container spacing={3} justifyContent="center">
          {['100L', '200L', '300L', '400L', '500L'].map((level) => (
            <Grid item key={level}>
              <Chip 
                label={level}
                variant="outlined"
                sx={{ 
                  fontSize: '1.2rem', 
                  py: 3, 
                  px: 2,
                  borderWidth: 2,
                  '&:hover': { bgcolor: 'primary.main', color: 'white' }
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          color: 'white',
          py: 8,
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
            Ready to Excel in Your Studies?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of Bingham University students who are already using ChongPQ 
            to achieve academic excellence.
          </Typography>
          <Button 
            variant="contained" 
            size="large"
            onClick={() => navigate('/register')}
            sx={{ 
              bgcolor: 'white', 
              color: 'primary.main',
              px: 6,
              py: 2,
              fontSize: '1.2rem',
              '&:hover': { bgcolor: 'grey.100' }
            }}
          >
            Start Learning Today
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.900', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <School sx={{ mr: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  ChongPQ
                </Typography>
              </Box>
              <Typography color="grey.400" sx={{ mb: 2 }}>
                Empowering Bingham University students with AI-driven learning solutions 
                for academic excellence and career success.
              </Typography>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button color="inherit" onClick={() => navigate('/about')}>About Us</Button>
                <Button color="inherit" onClick={() => navigate('/features')}>Features</Button>
                <Button color="inherit" onClick={() => navigate('/contact')}>Contact</Button>
                <Button color="inherit" onClick={() => navigate('/help')}>Help Center</Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Contact Info
              </Typography>
              <Typography color="grey.400" sx={{ mb: 1 }}>
                Bingham University
              </Typography>
              <Typography color="grey.400" sx={{ mb: 1 }}>
                Karu, Nasarawa State
              </Typography>
              <Typography color="grey.400">
                support@chongpq.edu.ng
              </Typography>
            </Grid>
          </Grid>
          <Box sx={{ borderTop: '1px solid', borderColor: 'grey.700', mt: 4, pt: 4, textAlign: 'center' }}>
            <Typography color="grey.400">
              © 2024 ChongPQ - Bingham University. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;