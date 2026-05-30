@echo off
cd /d "%~dp0"
echo(
echo ===========================================================
echo    Publish Free Romania Group to GitHub  (GitHub CLI)
echo ===========================================================
echo(
where git >nul 2>nul || ( echo [X] Git not found.  Install:  winget install --id Git.Git -e & echo Then open a NEW window and run this again. & pause & exit /b 1 )
where gh  >nul 2>nul || ( echo [X] GitHub CLI not found.  Install:  winget install --id GitHub.cli -e & echo Then open a NEW window and run this again. & pause & exit /b 1 )

REM --- trust this folder (F: drives don't record ownership) ---
set "CWD=%CD:\=/%"
git config --global --add safe.directory "%CWD%" >nul 2>nul

gh auth status >nul 2>nul
if errorlevel 1 (
  echo You are not signed in - a browser window will open to log in...
  gh auth login --hostname github.com --git-protocol https --web
)

set "NAME=free-romania-group"
set /p NAME=Repository name [free-romania-group]: 
if "%NAME%"=="" set "NAME=free-romania-group"

if not exist ".git" git init
git config core.longpaths true
git config user.email >nul 2>nul || git config user.email "you@example.com"
git config user.name  >nul 2>nul || git config user.name  "Free Romania Group"
git add -A
git commit -m "Publish Free Romania Group website" 2>nul
git branch -M main

echo(
echo Creating repo "%NAME%" and pushing all files...
gh repo create "%NAME%" --public --source . --remote origin --push
if errorlevel 1 ( echo Create/push failed - read the message above. & pause & exit /b 1 )

echo(
echo Enabling GitHub Pages (branch main, root)...
gh api -X POST repos/{owner}/{repo}/pages -f "source[branch]=main" -f "source[path]=/" >nul 2>nul
if errorlevel 1 echo (If that errored, just enable it once in Settings ^> Pages.)

for /f "delims=" %%U in ('gh api repos/{owner}/{repo}/pages --jq .html_url 2^>nul') do set "URL=%%U"
echo(
echo ===========================================================
if defined URL ( echo   LIVE in ~1 min:   %URL% ) else ( echo   Done. URL:  https://YOURNAME.github.io/%NAME%/ )
echo ===========================================================
pause
