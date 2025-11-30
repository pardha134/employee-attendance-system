@echo off
REM Employee Attendance System - Cloud Deployment Guide (Windows)
REM This batch file displays deployment instructions

echo.
echo ============================================================
echo.
echo    Employee Attendance System - Deployment Setup
echo.
echo ============================================================
echo.

REM Check if git is initialized
if not exist ".git" (
    echo ERROR: Git not initialized. Run: git init
    pause
    exit /b 1
)

echo [OK] Git repository found
echo.

REM Display current git status
echo Current Git Status:
git status
echo.

echo.
echo NEXT STEPS TO DEPLOY:
echo.
echo ========== STEP 1: PUSH TO GITHUB ==========
echo Run these commands:
echo.
echo git remote add origin https://github.com/nayabkalluri/employee-attendance-system.git
echo git branch -M main
echo git push -u origin main
echo.

echo ========== STEP 2: BACKEND - RENDER ==========
echo Go to: https://render.com
echo - Sign up with GitHub
echo - Create Web Service
echo - Build Command: cd server ^&^& npm install
echo - Start Command: cd server ^&^& npm start
echo - Add Environment Variables (see below)
echo.

echo ========== STEP 3: FRONTEND - VERCEL ==========
echo Go to: https://vercel.com
echo - Sign up with GitHub
echo - Import Project
echo - Root Directory: client
echo - Add Environment Variables (see below)
echo.

echo ========== STEP 4: ENVIRONMENT VARIABLES ==========
echo.
echo BACKEND (Render):
echo   PORT=5000
echo   NODE_ENV=production
echo   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/attendance_system
echo   JWT_SECRET=(strong random string)
echo   CORS_ORIGIN=https://your-frontend-url.vercel.app
echo.

echo FRONTEND (Vercel):
echo   VITE_API_URL=https://your-backend-url.onrender.com/api
echo.

echo ========== STEP 5: MONGODB SETUP ==========
echo Go to: https://mongodb.com/cloud/atlas
echo - Create free cluster (M0)
echo - Create database user
echo - Get connection string
echo - Use as MONGODB_URI
echo.

echo ========== STEP 6: SEED DATABASE ==========
echo After first deployment, use Render Shell:
echo cd server ^&^& npm run seed
echo.

echo ============================================================
echo More info: See GITHUB_DEPLOYMENT.md
echo ============================================================
echo.
pause
