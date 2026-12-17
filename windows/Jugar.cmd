@echo off
chcp 65001 >nul
title Q-Express - Cliente
"%~dp0node.exe" "%~dp0windows\cliente.cjs"
if errorlevel 1 pause
