@echo off
setlocal

REM Set JAVA_HOME - Edit this path if needed
set JAVA_HOME=C:\Program Files\Java\jdk-25

REM Verify Java exists
if not exist "%JAVA_HOME%\bin\java.exe" (
    echo Error: Java not found at %JAVA_HOME%
    echo Please edit start.bat and set the correct JAVA_HOME path
    pause
    exit /b 1
)

echo Using JAVA_HOME: %JAVA_HOME%
echo.

REM Export JAVA_HOME to environment and run mvnw
set "JAVA_HOME=%JAVA_HOME%"
mvnw.cmd spring-boot:run

endlocal
