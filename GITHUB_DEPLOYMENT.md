# 📱 GITHUB DEPLOYMENT GUIDE

This guide will help you deploy the Employee Attendance Management System to GitHub and make it publicly accessible.

## Step 1: Setup MongoDB Atlas (Free)

### 1.1 Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Try Free"
3. Sign up with your email
4. Create a free cluster (M0 tier - 512MB storage, perfect for projects)
5. Create a database user with a strong password
6. Add your IP address to Network Access (or allow 0.0.0.0/0 for development)

### 1.2 Get Connection String
1. Click "Connect" on your cluster
2. Choose "Drivers"
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `myFirstDatabase` with `attendance_system`

Example:
```
mongodb+srv://username:password@cluster.mongodb.net/attendance_system?retryWrites=true&w=majority
```

## Step 2: Initialize Git Locally

### 2.1 Initialize Git Repository
```powershell
cd D:\downloads\employee
git init
git add .
git commit -m "Initial commit: Employee Attendance Management System"
```

### 2.2 Create GitHub Repository
1. Go to [github.com/nayabkalluri](https://github.com/nayabkalluri)
2. Click "New" repository button
3. Repository name: `employee-attendance-system` (or similar)
4. Description: "Employee Attendance Management System - MERN Stack"
5. Public (to make it publicly accessible)
6. Do NOT initialize with README (you already have one)
7. Click "Create repository"

### 2.3 Connect Local to GitHub
```powershell
git remote add origin https://github.com/nayabkalluri/employee-attendance-system.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy Backend to Render

### 3.1 Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository

### 3.2 Configure Backend Service
1. **Name**: `employee-attendance-api`
2. **Environment**: Node
3. **Build Command**: `cd server && npm install`
4. **Start Command**: `cd server && npm start`
5. **Instance Type**: Free (or Starter for better performance)

### 3.3 Add Environment Variables
In Render dashboard, go to "Environment" and add:
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance_system
JWT_SECRET=your_strong_random_secret_key_here
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

Generate strong JWT_SECRET:
```powershell
# Run this in PowerShell
[System.Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

### 3.4 Deploy
- Render auto-deploys when you push to main
- Your backend URL will be: `https://employee-attendance-api.onrender.com`

## Step 4: Deploy Frontend to Vercel

### 4.1 Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Import Project"
4. Select your GitHub repository

### 4.2 Configure Frontend
1. **Framework**: Vite
2. **Root Directory**: `client`
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`

### 4.3 Add Environment Variables
In Vercel project settings, add:
```
VITE_API_URL=https://employee-attendance-api.onrender.com/api
```

### 4.4 Deploy
- Vercel auto-deploys when you push to main
- Your frontend URL will be: `https://your-project.vercel.app`

## Step 5: Update CORS Configuration

Update the CORS_ORIGIN in your Render environment variables:
```
CORS_ORIGIN=https://your-project.vercel.app
```

Then redeploy the backend on Render.

## Step 6: Seed Database (First Time Only)

After deployment, seed the database with test data:

### Option A: Using Render Shell
1. In Render dashboard, go to your backend service
2. Click "Shell" tab
3. Run:
```bash
cd server
npm run seed
```

### Option B: Using Local Environment
```powershell
$env:MONGODB_URI="your_mongodb_uri"
$env:JWT_SECRET="your_secret"
cd server
npm run seed
```

## Step 7: Test Your Deployment

### 7.1 Check Backend Health
```
https://employee-attendance-api.onrender.com/health
```

### 7.2 Test Login Endpoints
```
POST https://employee-attendance-api.onrender.com/api/auth/login
Content-Type: application/json

{
  "email": "manager@company.com",
  "password": "manager123"
}
```

### 7.3 Access Frontend
- Open `https://your-project.vercel.app` in browser
- Login with:
  - **Manager**: manager@company.com / manager123
  - **Employee**: john@company.com / employee123

## ✅ Live URLs

Once deployed, share these public URLs:

- **Frontend**: https://your-project.vercel.app
- **Backend API**: https://employee-attendance-api.onrender.com/api
- **GitHub**: https://github.com/nayabkalluri/employee-attendance-system

## 🔒 Security Checklist

- [x] JWT_SECRET changed to strong random string
- [x] CORS configured for your domain only
- [x] MongoDB password protected with unique user
- [x] No sensitive data in .env.example
- [x] Environment variables on cloud platforms
- [x] HTTPS enabled (automatic on both platforms)

## 📊 Monitoring

### Render Dashboard
- Real-time logs
- Deployment history
- Service status

### Vercel Dashboard
- Build logs
- Performance analytics
- Deployment preview URLs

## 🆘 Troubleshooting

### Frontend can't connect to backend
- Check VITE_API_URL is correct
- Check CORS_ORIGIN in Render
- Check MongoDB connection string

### Database connection failed
- Verify MongoDB credentials
- Check IP whitelist in MongoDB Atlas
- Ensure connection string format is correct

### Build fails on deployment
- Check build command matches your setup
- Verify Node version compatibility
- Check for missing dependencies

## 🚀 Next Steps

1. **Custom Domain** (Optional)
   - Render: Add custom domain in settings
   - Vercel: Add domain in settings

2. **SSL Certificate** (Automatic)
   - Both platforms provide free HTTPS

3. **Monitoring & Logs**
   - Set up Sentry for error tracking
   - Use Papertrail for centralized logging

4. **CI/CD** (Optional)
   - GitHub Actions configured in `.github/workflows/deploy.yml`
   - Auto-deploys on push to main

## 📞 Support

If you encounter issues:
1. Check platform logs (Render/Vercel dashboard)
2. Verify environment variables
3. Test API endpoints using Postman/curl
4. Check MongoDB Atlas connection

---

**Deployed successfully! 🎉**
