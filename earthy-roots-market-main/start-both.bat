@echo off
echo Starting Earthy Roots Market - Backend and Frontend...
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak > nul
echo.
echo Starting Frontend Development Server...
start "Frontend Server" cmd /k "npm run dev"
echo.
echo Both servers are starting in separate windows.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
pause
