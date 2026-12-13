@echo off
cd /d "%~dp0backend"
if not exist node_modules\express (call npm ci || exit /b 1)
echo Open http://127.0.0.1:4180 in your browser
node local.js
pause
