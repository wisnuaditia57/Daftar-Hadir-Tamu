@echo off
title Buku Tamu - Web Server
color 1f

echo ============================================
echo       BUKU TAMU - WEB SERVER
echo ============================================
echo.
echo Starting server...
echo.

start chrome http://localhost:8080/index.html

python -m http.server 8080 --directory "%~dp0"

pause
