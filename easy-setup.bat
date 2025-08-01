@echo off
echo 🎯 Budget Buddy Dashboard - Easy Setup
echo =====================================
echo.

echo ✅ Step 1: Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo.
    echo 📥 Please install Node.js first:
    echo 1. Go to https://nodejs.org
    echo 2. Download and install the LTS version
    echo 3. Restart this script
    echo.
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed!
    node --version
)

echo.
echo ✅ Step 2: Installing project dependencies...
echo This might take a few minutes...
npm install

if %errorlevel% neq 0 (
    echo ❌ Installation failed!
    echo Please check your internet connection and try again.
    pause
    exit /b 1
)

echo.
echo ✅ Step 3: Starting the dashboard...
echo Your browser will open automatically!
echo.
echo 🎉 Success! The dashboard will open at http://localhost:3000
echo.
echo To stop the project later: Press Ctrl+C
echo.

npm start
