@echo off
REM Direct Spring Boot runner - bypasses mvnw.cmd syntax issues
setlocal enabledelayedexpansion

set "JAVA_HOME=C:\Program Files\Java\jdk-25"

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo Error: Java not found at %JAVA_HOME%
    echo Please edit this file and set the correct JAVA_HOME path
    pause
    exit /b 1
)

echo Using JAVA_HOME: %JAVA_HOME%
echo.

REM Change to script directory to avoid path issues
pushd "%~dp0"
set "MAVEN_PROJECTBASEDIR=%CD%"
set "WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"

REM Check if wrapper jar exists
if not exist "%WRAPPER_JAR%" (
    echo Error: Maven wrapper jar not found
    popd
    pause
    exit /b 1
)

echo Starting Spring Boot application...
echo.

REM Run Maven using Java directly - use short paths to avoid space issues
"%JAVA_HOME%\bin\java.exe" -Dmaven.multiModuleProjectDirectory="%MAVEN_PROJECTBASEDIR%" -classpath "%WRAPPER_JAR%" org.apache.maven.wrapper.MavenWrapperMain spring-boot:run

popd
endlocal
