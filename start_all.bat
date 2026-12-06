@echo off
echo ===================================================
echo        Starting Sahayak AI Multi-Agent Platform
echo ===================================================
echo.
echo [1/2] Starting FastAPI Backend on http://localhost:8000 ...
start cmd /k "cd backend && python run_backend.py"

echo [2/2] Starting React Frontend on http://localhost:3000 ...
start cmd /k "cd frontend && npm run dev"

echo.
echo Both servers initiated!
echo Backend Docs: http://localhost:8000/docs
echo Frontend App: http://localhost:3000 (or http://localhost:5173)
echo.
