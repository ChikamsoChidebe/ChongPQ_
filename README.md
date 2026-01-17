# ChongPQ - Bingham University AI Question Bank System

## System Architecture

### Tech Stack
- **Backend**: Node.js, Express.js, MongoDB
- **Frontend**: React.js, Material-UI
- **AI Engine**: OpenAI API / Custom ML models
- **Authentication**: JWT
- **Deployment**: Render/Vercel

### Core Features
1. Student Registration & Authentication
2. Question Management (CRUD)
3. Topic & Level Filtering (100L-500L)
4. AI-Powered Quiz Generation
5. Adaptive Learning Recommendations
6. Admin Dashboard
7. Performance Analytics

### Project Structure
```
chongpq-bingham/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
└── ai-engine/
    ├── quiz-generator/
    ├── answer-evaluator/
    └── recommendation-engine/
```