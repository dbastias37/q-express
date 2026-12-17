@echo off
chcp 65001 >nul
title Q-Express - Servidor
"%~dp0node.exe" "%~dp0windows\cliente.cjs" --config
pause
