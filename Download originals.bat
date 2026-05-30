@echo off
title Free Romania Group - Download originals
echo.
echo  This will download all original photos and documents
echo  from freeromaniagroup.com into this folder.
echo  An internet connection is required.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0download-assets.ps1"
echo.
echo  Finished. You can now run "Start website.bat".
echo.
pause
