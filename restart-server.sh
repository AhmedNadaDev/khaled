#!/bin/bash

# Script untuk restart server Technogate
echo "Restarting Technogate server..."

# Check if PM2 is installed
if ! command -v pm2 &> /dev/null; then
    echo "PM2 not found. Installing PM2 globally..."
    npm install -g pm2
fi

# Check if app is running
if pm2 list | grep -q "technogate"; then
    echo "Restarting existing Technogate process..."
    pm2 restart technogate
else
    echo "Starting Technogate with PM2..."
    pm2 start ecosystem.config.js
fi

echo "Server restart completed!"
echo "Check status with: pm2 status"
echo "View logs with: pm2 logs technogate" 