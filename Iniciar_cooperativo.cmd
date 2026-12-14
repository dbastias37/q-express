@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Se necesita Node.js 20 o posterior para el cooperativo.
  echo Para jugar solo abre Q-Express.html
  pause
  exit /b 1
)
echo Q-express - Mantengan esta ventana abierta mientras juegan.
echo Para cerrar el servidor, pulsen Ctrl+C.
node servidor.cjs
if errorlevel 1 pause
