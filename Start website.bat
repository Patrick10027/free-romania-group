@echo off
title Free Romania Group - Local website
cd /d "%~dp0"
set "PYEXE="
for %%P in (py.exe python.exe python3.exe) do (
  where %%P >nul 2>nul && set "PYEXE=%%P"
)
if defined PYEXE (
  echo.
  echo  Starting a local web server at  http://localhost:8000
  echo  Your browser will open automatically.
  echo  Keep this window open while viewing the site. Press Ctrl+C to stop.
  echo.
  start "" http://localhost:8000/index.html
  %PYEXE% -m http.server 8000
) else (
  echo.
  echo  Python was not found, so the site will open directly in your browser.
  echo  ^(For best results install Python, or just upload the folder to your web host.^)
  echo.
  start "" "%~dp0index.html"
  pause
)
