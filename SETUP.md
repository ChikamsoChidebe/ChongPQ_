# ChongPQ - Bingham University Setup Guide

## Quick Start

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 3. Database Setup
- Install MongoDB locally or use MongoDB Atlas
- Update MONGODB_URI in backend/.env

## Features Implemented

### ✅ Core Features
- User authentication (students, lecturers, admin)
- Question management with CRUD operations
- Level-based filtering (100L-500L)
- Quiz generation and submission
- Performance tracking and analytics

### ✅ AI Features
- Adaptive quiz generation based on user performance
- Personalized study recommendations
- AI study assistant for explanations
- Smart answer evaluation with confidence scoring

### ✅ Admin Features
- Dashboard with system statistics
- Bulk question upload via CSV
- Question approval workflow
- User performance analytics

### ✅ UI/UX Features
- Responsive Material-UI design
- Dark/light theme support
- Real-time quiz timer
- Performance charts and analytics
- Clean navigation with role-based access

## Default Users
Create these users for testing:
- Admin: admin@bingham.edu.ng / password123
- Lecturer: lecturer@bingham.edu.ng / password123
- Student: student@bingham.edu.ng / password123

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile

### Questions
- GET /api/questions (with filters)
- POST /api/questions (admin only)
- GET /api/questions/metadata

### Quiz
- POST /api/quiz/generate
- POST /api/quiz/submit
- GET /api/quiz/history

### AI
- POST /api/ai/generate-quiz
- GET /api/ai/recommendations
- POST /api/ai/study-help

### Admin
- GET /api/admin/stats
- POST /api/admin/upload-questions
- GET /api/admin/pending-questions

## Deployment Ready
- Render configuration included
- Environment variables documented
- Sample data provided
- Production build scripts configured