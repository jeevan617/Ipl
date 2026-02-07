#!/bin/bash

# Function to handle cleanup on exit
cleanup() {
    echo "Stopping servers..."
    kill $(jobs -p) 2>/dev/null
    exit
}

trap cleanup SIGINT SIGTERM

echo "🏏 Starting IPL Score Prediction System..."

# Start Backend
echo "Starting Backend (Flask)..."
cd backend
if [ -d "venv" ]; then
    PYTHON_CMD="./venv/bin/python3"
else
    PYTHON_CMD="python3"
fi
$PYTHON_CMD app.py &
BACKEND_PID=$!
cd ..

# Wait for backend to be ready (naive wait)
echo "Waiting for backend to initialize..."
sleep 5

# Start Frontend
echo "Starting Frontend (React)..."
cd frontend
npm run dev -- --host &
FRONTEND_PID=$!
cd ..

echo "✅ System Running!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:5173"
echo "Press Ctrl+C to stop."

wait
