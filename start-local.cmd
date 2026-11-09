@echo off
setlocal
title NTJ Art Site - local preview
cd /d "%~dp0"

rem --- Use the newer Node that is installed next to this project -------------
set "NODE22=C:\Users\Lenovo\node-v22.20.0-win-x64"
if exist "%NODE22%\node.exe" set "PATH=%NODE22%;%PATH%"

echo ============================================================
echo   Nathan Tyler Johnson - site preview
echo ============================================================
echo.
echo Node in use:
node -v
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=12)||(a===20&&b>=19)?0:1)"
if errorlevel 1 (
  echo.
  echo WARNING: this version of Node is too old for Tailwind 4 / Next 16.
  echo Install Node 22 LTS, or change the NODE22 line near the top of this file.
  echo See docs\RUN-LOCALLY.md for details.
  echo.
  pause
)

if not exist "node_modules" (
  echo.
  echo First run - installing dependencies. This takes a few minutes...
  call npm install
  if errorlevel 1 goto fail
)

echo.
echo Opening http://localhost:3000
echo Keep this window open while you browse. Press Ctrl+C to stop.
echo.
start "" http://localhost:3000
node node_modules\next\dist\bin\next dev -p 3000
goto end

:fail
echo.
echo Install failed. Open docs\RUN-LOCALLY.md and read the troubleshooting table.
pause

:end
pause
