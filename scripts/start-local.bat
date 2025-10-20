@echo off
echo Starting AI SaaS Platform locally...

echo.
echo Starting PostgreSQL (make sure PostgreSQL is installed and running)
echo Database URL: postgresql://postgres:password@localhost:5432/aisaas

echo.
echo Starting Redis (make sure Redis is installed and running)
echo Redis URL: redis://localhost:6379

echo.
echo Installing backend dependencies...
cd backend
pip install -r requirements.txt

echo.
echo Starting FastAPI backend...
start cmd /k "uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo.
echo Installing frontend dependencies...
cd ..\frontend
call npm install

echo.
echo Starting Next.js frontend...
start cmd /k "npm run dev"

echo.
echo ========================================
echo Backend running at: http://localhost:8000
echo Frontend running at: http://localhost:3000
echo API Documentation: http://localhost:8000/docs
echo ========================================

pause