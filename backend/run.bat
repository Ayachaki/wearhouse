@echo off
REM Helper script to run Spring Boot with auto-detected Java
setlocal enabledelayedexpansion

REM Try to find JAVA_HOME from registry first (most reliable)
set JAVA_HOME=
for /f "tokens=2*" %%a in ('reg query "HKLM\SOFTWARE\JavaSoft\Java Development Kit" /s /v JavaHome 2^>nul ^| findstr /i "JavaHome"') do (
    set "JAVA_HOME=%%b"
    goto :check_java_home
)

REM If registry method failed, try common installation paths
:check_java_home
if "!JAVA_HOME!"=="" (
    REM Check for JDK directories
    for /f "tokens=*" %%k in ('dir /b /ad "C:\Program Files\Java\jdk-*" 2^>nul') do (
        set "TEST_PATH=C:\Program Files\Java\%%k"
        if exist "!TEST_PATH!\bin\java.exe" (
            set "JAVA_HOME=!TEST_PATH!"
            goto :found_jdk
        )
    )
    :found_jdk
    
    REM If still not found, try specific versions
    if "!JAVA_HOME!"=="" (
        if exist "C:\Program Files\Java\jdk-25\bin\java.exe" (
            set "JAVA_HOME=C:\Program Files\Java\jdk-25"
        ) else if exist "C:\Program Files\Java\jdk-24\bin\java.exe" (
            set "JAVA_HOME=C:\Program Files\Java\jdk-24"
        ) else if exist "C:\Program Files\Java\jdk-23\bin\java.exe" (
            set "JAVA_HOME=C:\Program Files\Java\jdk-23"
        ) else if exist "C:\Program Files\Java\jdk-22\bin\java.exe" (
            set "JAVA_HOME=C:\Program Files\Java\jdk-22"
        ) else if exist "C:\Program Files\Java\jdk-21\bin\java.exe" (
            set "JAVA_HOME=C:\Program Files\Java\jdk-21"
        ) else if exist "C:\Program Files\Java\jdk-17\bin\java.exe" (
            set "JAVA_HOME=C:\Program Files\Java\jdk-17"
        )
    )
)

REM Verify JAVA_HOME is set and valid
if "!JAVA_HOME!"=="" (
    echo.
    echo ========================================
    echo Error: Could not automatically detect JAVA_HOME
    echo ========================================
    echo.
    echo Please set JAVA_HOME manually:
    echo   set "JAVA_HOME=C:\Program Files\Java\jdk-25"
    echo   (Adjust the path to match your Java installation)
    echo.
    echo Then run: .\mvnw.cmd spring-boot:run
    echo.
    pause
    exit /b 1
)

if not exist "!JAVA_HOME!\bin\java.exe" (
    echo.
    echo ========================================
    echo Error: JAVA_HOME is set to invalid directory
    echo ========================================
    echo.
    echo JAVA_HOME: !JAVA_HOME!
    echo.
    echo Please set JAVA_HOME manually to the correct JDK path
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Java Detection Successful
echo ========================================
echo JAVA_HOME: !JAVA_HOME!
echo.
echo Starting Spring Boot application...
echo.

REM Set JAVA_HOME and run Maven Wrapper
set "JAVA_HOME=!JAVA_HOME!"
call .\mvnw.cmd %*

endlocal
