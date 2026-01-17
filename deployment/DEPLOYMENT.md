# Deployment Instructions

## Render Deployment

1. **Backend Setup:**
   - Connect GitHub repo to Render
   - Create Web Service
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Add environment variables: MONGODB_URI, JWT_SECRET

2. **Frontend Setup:**
   - Create Static Site
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/build`

3. **Database:**
   - Use MongoDB Atlas (free tier)
   - Add connection string to MONGODB_URI

## Vercel Alternative

1. **Frontend:**
   ```bash
   cd frontend
   vercel --prod
   ```

2. **Backend:**
   - Deploy to Railway or Render
   - Update API endpoints in frontend

## Environment Variables
- MONGODB_URI: MongoDB connection string
- JWT_SECRET: Random secret key
- PORT: 5000 (default)