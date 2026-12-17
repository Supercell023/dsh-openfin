@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo [OpenFin Arena] Node.js 22+ is required: https://nodejs.org
  pause
  exit /b 1
)
if not exist node_modules (
  echo [OpenFin Arena] Installing dependencies...
  call npm install || (pause & exit /b 1)
)
if not exist client\dist\app.js (
  echo [OpenFin Arena] Building client...
  call npm run build || (pause & exit /b 1)
)
echo [OpenFin Arena] Starting at http://127.0.0.1:4173 ...
start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:4173'"
node server/index.mjs
if errorlevel 1 pause
endlocal
