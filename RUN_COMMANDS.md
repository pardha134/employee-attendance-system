# 🚀 Commands to Run the Application

## ✅ Port 5000 is now free and ready!

---

## Option 1: Easy Way (Recommended)

**Just double-click this file:**
```
START_SERVERS.bat
```

It will:
- Start backend on port 5000
- Start frontend on port 3000
- Open browser automatically

---

## Option 2: Manual Commands

### Step 1: Open Terminal 1 (Backend)

```bash
cd server
npm run dev
```

**You should see:**
```
MongoDB Connected: localhost
Server running on port 5000
```

### Step 2: Open Terminal 2 (Frontend)

```bash
cd client
npm run dev
```

**You should see:**
```
VITE ready in XXX ms
Local: http://localhost:3000
```

### Step 3: Open Browser

```
http://localhost:3000
```

---

## 🛑 If Port 5000 is Already in Use

**Run this command first:**
```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
```

**Or manually:**
```cmd
taskkill /F /IM node.exe
```

---

## ✅ Verify Servers are Running

**Check Backend:**
```bash
curl http://localhost:5000
```
Should return: `{"message":"Employee Attendance API"}`

**Check Frontend:**
Open: http://localhost:3000

---

## 📝 First Time Setup

**Install dependencies (only needed once):**

```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

---

## 🎯 Quick Reference

| Action | Command |
|--------|---------|
| Start Backend | `cd server && npm run dev` |
| Start Frontend | `cd client && npm run dev` |
| Stop Servers | Press `Ctrl + C` in each terminal |
| Kill All Node | `taskkill /F /IM node.exe` |
| Check Backend | `curl http://localhost:5000` |
| Open Frontend | `http://localhost:3000` |

---

## 🎉 That's It!

Your application will be running on:
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000

**Start by registering a manager at:**
http://localhost:3000/manager/register
