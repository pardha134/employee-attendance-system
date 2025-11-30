@echo off
echo ========================================
echo Starting Employee Attendance System
echo ========================================
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd client && npm run dev"

echo.
echo ========================================
echo Servers are starting...
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Wait 10 seconds, then open:
echo http://localhost:3000
echo ========================================
echo.

timeout /t 10 /nobreak

start http://localhost:3000

echo.
echo Application opened in browser!
echo.
echo Login Credentials:
echo Manager:  manager@company.com / manager123
echo Employee: john@company.com / employee123
echo.
pause
