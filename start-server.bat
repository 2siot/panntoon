@echo off
setlocal
cd /d "%~dp0"
cd app

if exist node_modules goto skipinstall
echo [setup] installing packages - npm install
call npm install
if errorlevel 1 (
  echo.
  echo npm install failed. Check that Node.js is installed.
  pause
  exit /b 1
)
:skipinstall

if exist public\assets\characters\CH01_E00_DEFAULT.png goto skipassets
echo [setup] generating placeholder assets - npm run generate:assets
call npm run generate:assets
:skipassets

echo.
echo Starting KAIJA_TOON local server.
echo   Admin console : http://localhost:4173/admin.html
echo   Mobile viewer : http://localhost:4173/viewer.html
echo.
echo Close this window or press Ctrl+C to stop.
echo.

call npm run dev

pause
