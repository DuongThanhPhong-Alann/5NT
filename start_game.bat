@echo off
title Ngu Hanh Khoi Nguyen - 3D RPG Launcher
cd /d "%~dp0game"
echo ======================================================
echo   NGU HANH KHOI NGUYEN - Khoi dong game 3D (Port 5173)
echo ======================================================
call npm.cmd run dev
pause
