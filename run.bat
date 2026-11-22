@echo off
title Subhashree 3D Portfolio Server
echo ========================================================
echo   Starting Subhashree 3D Developer Portfolio...
echo   URL: http://localhost:5500/
echo ========================================================
start http://localhost:5500/
powershell -ExecutionPolicy Bypass -NoProfile -File "%~dp0serve.ps1" -Port 5500
pause
