@echo off
chcp 65001 >nul
title Q-Express - Servidor privado
pushd "%~dp0"
"%~dp0node.exe" "%~dp0windows\host.cjs"
if errorlevel 1 pause
popd
