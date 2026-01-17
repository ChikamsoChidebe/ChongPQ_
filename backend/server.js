const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const questionRoutes = require('./routes/questions');
const quizRoutes = require('./routes/quiz');
const adminRoutes = require('./routes/admin');
const aiRoutes = require('./routes/ai');
const User = require('./models/User');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chongpq-bingham')
  .then(() => {
    console.log('MongoDB connected');
    seedDemoUsers();
  })
  .catch(err => console.error('MongoDB connection error:', err));

// Seed demo users
const seedDemoUsers = async () => {
  try {
    const demoUsers = [
      {
        name: 'Admin User',
        email: 'admin@deanham.edu',
        password: 'password123',
        role: 'admin',
        department: 'Administration'
      },
      {
        name: 'Lecturer User',
        email: 'lecturer@deanham.edu',
        password: 'password123',
        role: 'lecturer',
        department: 'Computer Science'
      },
      {
        name: 'Student User',
        email: 'student@deanham.edu',
        password: 'password123',
        role: 'student',
        level: '200L',
        department: 'Computer Science'
      }
    ];

    for (const userData of demoUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        const user = new User(userData);
        await user.save();
        console.log(`Demo user created: ${userData.email}`);
      }
    }
  } catch (error) {
    console.error('Error seeding demo users:', error);
  }
};

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));