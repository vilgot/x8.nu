@echo off
rem Uploads everything in this folder to GitHub. Cloudflare then updates the site.
cd /d "%~dp0"

where git >nul 2>&1
if errorlevel 1 (
  echo Git is not installed. Get it from https://git-scm.com/download/win and run this file again.
  pause
  exit /b 1
)

if not exist .git git init -q -b main || goto fail
git remote get-url origin >nul 2>&1 || git remote add origin https://github.com/vilgot/x8.nu || goto fail
rem The noreply address keeps a private email out of the commits
git config user.name >nul || git config user.name vilgot
git config user.email >nul || git config user.email vilgot@users.noreply.github.com

git fetch -q origin main || goto fail
rem First run: continue from what is already on GitHub instead of overwriting its history
git rev-parse -q --verify HEAD >nul 2>&1 || git reset -q origin/main || goto fail

git add -A || goto fail
git diff --cached --quiet || git commit -q -m "Update site" || goto fail
git pull -q --rebase origin main || goto fail
git push -u origin main || goto fail

echo.
echo Done. Cloudflare updates the site in about a minute.
pause
exit /b 0

:fail
echo.
echo Something went wrong. Nothing on GitHub was overwritten. Copy the text above and send it to Claude.
pause
exit /b 1
