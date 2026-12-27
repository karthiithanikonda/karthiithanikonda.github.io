@echo off
title Portfolio
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install it from https://nodejs.org and start this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing. This happens only the first time...
  call npm ci
  if errorlevel 1 goto failed
)
call npm run build
if errorlevel 1 goto failed
echo.
echo The website opens in your browser. Keep this window open, and close it to stop.
call npx vite preview --port 4300 --open
exit /b 0
:failed
echo.
echo It did not work. Take a photo of this window and send it in the chat.
pause
exit /b 1
