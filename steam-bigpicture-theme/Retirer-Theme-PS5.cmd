@echo off
chcp 65001 >nul
title Retirer le theme PS5 - Steam Big Picture
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js est requis : https://nodejs.org
  pause
  exit /b 1
)
node "%~dp0inject.js" --remove
timeout /t 3 >nul
