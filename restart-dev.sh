#!/bin/bash

# Script untuk restart development server Technogate
echo "Restarting Technogate development server..."

# Check if there's a running dev process
if pgrep -f "next dev" > /dev/null; then
    echo "Stopping existing development server..."
    pkill -f "next dev"
    sleep 2
fi

# Start development server
echo "Starting development server..."
npm run dev &

echo "Development server restarted!"
echo "Check if server is running on http://localhost:3000" 