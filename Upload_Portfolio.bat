@echo off
setlocal
rem Sends this website to GitHub. It never forces, deletes or overwrites the history there.
cd /d "%~dp0" || goto :end
where git >nul 2>nul || goto :nogit
echo.
echo  This will update your live portfolio website, where everyone can see it:
echo    https://karthiithanikonda.github.io
echo.
set "ANSWER="
set /p "ANSWER=Upload now? Type Y and press Enter: "
if /i not "%ANSWER%"=="Y" goto :cancelled
git -c safe.directory=* --no-pager push -u origin main
if errorlevel 1 goto :failed
echo.
echo  The files are on GitHub. The website is ready when this page shows a green tick:
echo    https://github.com/karthiithanikonda/karthiithanikonda.github.io/actions
goto :end
:nogit
echo Git is not installed. Get it from https://git-scm.com/download/win and start this file again.
goto :end
:cancelled
echo Nothing was uploaded.
goto :end
:failed
echo.
echo  The upload did not work. Check your internet connection, then try again.
echo  If it still fails, send Claude a screenshot of this window.
:end
echo.
pause
endlocal
