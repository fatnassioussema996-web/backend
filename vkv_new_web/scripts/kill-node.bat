@echo off
REM Batch script to kill all Node.js processes on Windows
REM Usage: scripts\kill-node.bat

echo Searching for Node.js processes...

tasklist /FI "IMAGENAME eq node.exe" 2>NUL | find /I /N "node.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo Found Node.js processes:
    tasklist /FI "IMAGENAME eq node.exe"
    echo.
    taskkill /F /IM node.exe
    echo All Node.js processes terminated.
) else (
    echo No Node.js processes found.
)

pause


