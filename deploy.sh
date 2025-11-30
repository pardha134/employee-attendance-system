#!/bin/bash

# Employee Attendance System - Cloud Deployment Script
# This script guides you through deploying to Render and Vercel

echo "🚀 Employee Attendance System - Deployment Setup"
echo "=================================================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git not initialized. Run: git init"
    exit 1
fi

echo "✅ Git repository found"
echo ""

# Display current git status
echo "📊 Current Git Status:"
git status
echo ""

# Instructions for pushing to GitHub
echo "📋 NEXT STEPS TO DEPLOY:"
echo ""
echo "1️⃣  PUSH TO GITHUB"
echo "   git remote add origin https://github.com/nayabkalluri/employee-attendance-system.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""

echo "2️⃣  BACKEND - DEPLOY TO RENDER"
echo "   - Go to https://render.com"
echo "   - Sign up with GitHub"
echo "   - Create Web Service"
echo "   - Connect repository"
echo "   - Build Command: cd server && npm install"
echo "   - Start Command: cd server && npm start"
echo "   - Add Environment Variables (see below)"
echo ""

echo "3️⃣  FRONTEND - DEPLOY TO VERCEL"
echo "   - Go to https://vercel.com"
echo "   - Sign up with GitHub"
echo "   - Import Project"
echo "   - Select repository"
echo "   - Root Directory: client"
echo "   - Add Environment Variables (see below)"
echo ""

echo "4️⃣  ENVIRONMENT VARIABLES NEEDED:"
echo ""
echo "📦 BACKEND (Render):"
echo "   PORT=5000"
echo "   NODE_ENV=production"
echo "   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/attendance_system"
echo "   JWT_SECRET=(generate with: openssl rand -base64 32)"
echo "   CORS_ORIGIN=https://your-frontend-url.vercel.app"
echo ""

echo "📦 FRONTEND (Vercel):"
echo "   VITE_API_URL=https://your-backend-url.onrender.com/api"
echo ""

echo "5️⃣  MONGODB - SETUP DATABASE"
echo "   - Go to https://mongodb.com/cloud/atlas"
echo "   - Create free cluster"
echo "   - Create database user"
echo "   - Get connection string"
echo "   - Use as MONGODB_URI"
echo ""

echo "6️⃣  SEED DATABASE (After first deployment)"
echo "   - Use Render Shell to run:"
echo "   cd server && npm run seed"
echo ""

echo "=================================================="
echo "📖 Full documentation: See GITHUB_DEPLOYMENT.md"
echo "=================================================="
