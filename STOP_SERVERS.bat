@echo off
echo ========================================
echo Stopping All Servers
echo ========================================
echo.

echo Stopping Node.js processes...
taskkill /F /IM node.exe >nul 2>&1

echo.
echo All servers stopped!
echo ========================================
pause
