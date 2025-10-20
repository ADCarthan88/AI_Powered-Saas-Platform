@echo off
echo Starting AI SaaS Platform Development Environment...

echo.
echo Checking if Docker is running...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Docker is not installed or not running. Please install Docker Desktop.
    pause
    exit /b 1
)

echo.
echo Starting services with Docker Compose...
docker-compose up --build -d

echo.
echo Waiting for services to be ready...
timeout /t 10 /nobreak >nul

echo.
echo ========================================
echo Services Status:
echo ========================================
docker-compose ps

echo.
echo ========================================
echo Application URLs:
echo ========================================
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo ========================================

echo.
echo To stop services, run: docker-compose down
echo To view logs, run: docker-compose logs -f
echo.

pause