#!/bin/bash

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: ChongPQ - Bingham University AI Question Bank System

Features:
- Responsive landing page with Bingham University branding
- Advanced user authentication and registration
- AI-powered quiz generation and adaptive learning
- Comprehensive dashboard with study streaks and achievements
- Admin panel with question management and analytics
- Real-time notifications and performance tracking
- Mobile-responsive design throughout
- Professional UI with Material-UI components"

# Add remote origin (replace with your repository URL)
# git remote add origin https://github.com/yourusername/chongpq-bingham.git

# Push to main branch
# git branch -M main
# git push -u origin main

echo "Git repository initialized and committed successfully!"
echo "To push to GitHub:"
echo "1. Create a new repository on GitHub"
echo "2. Run: git remote add origin <your-repo-url>"
echo "3. Run: git branch -M main"
echo "4. Run: git push -u origin main"