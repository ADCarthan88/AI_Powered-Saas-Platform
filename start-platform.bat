@echo off
echo ========================================
echo   AI-Powered SaaS Platform Startup
echo ========================================

echo.
echo Starting Backend (FastAPI)...
cd backend
start "Backend Server" cmd /k "uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo.
echo Starting Frontend (Next.js)...
cd ..\frontend
start "Frontend Server" cmd /k "npm run dev"

echo.
echo ========================================
echo Platform is starting up...
echo ========================================
echo Backend API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo Frontend: http://localhost:3000
echo ========================================

echo.
echo Waiting for servers to start...
timeout /t 5 /nobreak >nul

echo.
echo Opening browser...
start http://localhost:3000

echo.
echo Platform is ready! Press any key to exit...
pause >nul