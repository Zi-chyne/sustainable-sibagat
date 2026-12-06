@echo off
echo ========================================
echo    Earthy Roots Market - Full Stack
echo ========================================
echo.
echo Checking prerequisites...
echo.

REM Check if MongoDB service is running
sc query "MongoDB" >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ MongoDB service not found or not running
    echo Please start MongoDB service or install MongoDB
    echo.
    pause
    exit /b 1
) else (
    echo ✅ MongoDB service is running
)

echo.
echo Starting both Backend and Frontend servers...
echo.
echo 📋 What will happen:
echo   🔵 BACKEND  - API Server on http://localhost:5000
echo   🟢 FRONTEND - Web App on http://localhost:8080
echo.
echo Press Ctrl+C to stop both servers
echo.
pause

npm start
