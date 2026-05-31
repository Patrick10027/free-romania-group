@echo off
title Free Romania Group - Update website
cd /d "%~dp0"
echo(
echo  Publishing your latest changes to GitHub Pages...
echo(
where git >nul 2>nul || ( echo Git not found. Install from https://git-scm.com/download/win & pause & exit /b 1 )
set "CWD=%CD:\=/%"
git config --global --add safe.directory "%CWD%" >nul 2>nul
git rev-parse --is-inside-work-tree >nul 2>nul || ( echo This folder isn't published yet - run publish-to-github.bat first. & pause & exit /b 1 )
git remote get-url origin >nul 2>nul || ( echo No GitHub link found - run publish-to-github.bat first. & pause & exit /b 1 )
git config user.email >nul 2>nul || git config user.email "you@example.com"
git config user.name  >nul 2>nul || git config user.name  "Free Romania Group"
git add -A
git commit -m "Update site %DATE% %TIME%" >nul 2>nul || echo  (Nothing new to commit - pushing anyway.)
git push
if errorlevel 1 ( echo( & echo Push failed - you may need to sign in, or check your connection. & pause & exit /b 1 )
echo(
echo  Done!  Your live site refreshes in about a minute:
for /f "delims=" %%U in ('gh api repos/{owner}/{repo}/pages --jq .html_url 2^>nul') do echo     %%U
echo(
pause
