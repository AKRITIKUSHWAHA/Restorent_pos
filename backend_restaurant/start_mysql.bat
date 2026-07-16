@echo off
echo Starting MySQL80 service with Administrator privileges...
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running as Administrator...
    net start MYSQL80
) else (
    echo Requesting Administrator privileges...
    powershell -Command "Start-Process cmd -Verb RunAs -ArgumentList '/c net start MYSQL80 && pause'"
)
