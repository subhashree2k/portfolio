@echo off
title Push Subhashree Portfolio to GitHub
echo ========================================================
echo   Pushing to https://github.com/subhashree2k/portfolio.git
echo   Branch: main
echo ========================================================
set "PATH=%LOCALAPPDATA%\Programs\Git\cmd;%PATH%"
cd /d "%~dp0"
git push -u origin main
if %errorlevel% equ 0 (
    echo.
    echo ========================================================
    echo   SUCCESS! Pushed to https://github.com/subhashree2k/portfolio
    echo   Your site will be live at:
    echo   https://subhashree2k.github.io/portfolio/
    echo ========================================================
) else (
    echo.
    echo If GitHub asks for authentication:
    echo 1. Use your GitHub Personal Access Token as the password.
    echo 2. Or sign in via browser if Git Credential Manager opens.
)
echo.
pause
