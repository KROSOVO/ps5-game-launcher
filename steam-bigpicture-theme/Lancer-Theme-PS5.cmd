@echo off
chcp 65001 >nul
title Theme PS5 Launcher - Steam Big Picture
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js est requis pour lancer ce theme : https://nodejs.org
  pause
  exit /b 1
)
node "%~dp0start.js"
echo.
pause
