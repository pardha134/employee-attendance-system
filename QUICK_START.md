# 🚀 Quick Start Guide

## Employee Attendance Management System

### 🌐 Access URLs
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## 📝 First Time Setup

The database starts empty. Create your accounts:

### Step 1: Register a Manager

1. **Open:** http://localhost:3000/manager/register
2. **Fill in:**
   - Name, Email, Password (min 6 chars)
   - Manager ID: MGR001
   - Department: Management
3. **Click "Register as Manager"**

### Step 2: Login as Manager

1. **Open:** http://localhost:3000/manager/login
2. **Enter your credentials**
3. **Access Manager Dashboard**

### Step 3: Register Employees

1. **Open:** http://localhost:3000/register
2. **Fill in:**
   - Name, Email, Password
   - Employee ID: EMP001, EMP002, etc.
   - Department: IT, HR, etc.
3. **Click "Register"**

---

## ✨ Features

### 👤 Employee Features

**Mark Attendance**
- Check-in and check-out daily
- Real-time clock display
- Automatic late detection (after 9 AM)
- Total hours calculation

**View History**
- See all past attendance
- Filter by date range
- Status badges

**Monthly Summary**
- Attendance rate percentage
- Present/absent/late counts

**Profile**
- View personal information

### 👨‍💼 Manager Features

**Dashboard**
- Team attendance statistics
- Present/absent/late counts
- Visual overview cards

**View All Employees**
- Complete attendance table
- Filter by date range and status
- Real-time data

**Export Reports**
- Download CSV files
- Custom date ranges
- Quick presets (7/30/90 days)

---

## 🚀 Running the Application

### Start Servers

**Option 1: Use Batch File (Windows)**
```bash
START_SERVERS.bat
```

**Option 2: Manual Start**

Terminal 1 - Backend:
```bash
cd server
npm run dev
```

Terminal 2 - Frontend:
```bash
cd client
npm run dev
```

### Stop Servers

**Option 1: Use Batch File**
```bash
STOP_SERVERS.bat
```

**Option 2: Manual Stop**
- Close terminal windows
- Or press Ctrl+C in each terminal

---

## 📚 Documentation

- **README.md** - Project overview and setup
- **FEATURES.md** - Complete feature list
- **DEPLOYMENT.md** - Production deployment guide

---

## 🆘 Troubleshooting

**Frontend not loading?**
- Check if running on port 3000
- Clear browser cache

**Backend not responding?**
- Check if MongoDB is running
- Verify .env file exists
- Check port 5000 is free

**Can't login?**
- Make sure you registered first
- Check email and password

---

## 🎉 You're All Set!

1. Register a manager
2. Register employees
3. Start marking attendance
4. View reports and analytics

**Enjoy your attendance system!** 🚀
