@echo off
setlocal
title NTJ Art Site - stop preview
cd /d "%~dp0"

set "PORT=3000"

echo ============================================================
echo   Nathan Tyler Johnson - stopping the site preview
echo ============================================================
echo.

rem --- 1. Close the preview window started by start-local.cmd ---------------
rem     This is the normal case: the black window with the dev server in it.
taskkill /FI "WINDOWTITLE eq NTJ Art Site - local preview" /T /F >nul 2>&1
if not errorlevel 1 echo Closed the preview window.

rem --- 2. Anything still listening on the port ------------------------------
rem     Covers a server started by hand in a terminal (npm run dev / npm start).
rem     netstat lists one line per address family, so the same pid can appear
rem     twice - P_<pid> guards against killing (and reporting) it twice.
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:"LISTENING" ^| findstr /c:":%PORT% "') do (
  if not defined P_%%p (
    set "P_%%p=1"
    echo Stopping process %%p on port %PORT% ...
    taskkill /PID %%p /T /F >nul 2>&1
  )
)

rem --- 3. Report the truth, then wait so the result stays readable -----------
echo.
netstat -ano | findstr /r /c:"LISTENING" | findstr /c:":%PORT% " >nul
if errorlevel 1 (
  echo Done - nothing is listening on port %PORT%. The site is stopped.
) else (
  echo Could not stop everything on port %PORT%.
  echo Open Task Manager, find the "Node.js" processes, and click End task.
)

echo.
echo You can close this window, or press any key.
pause >nul
