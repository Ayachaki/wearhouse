# PowerShell version - handles spaces better
$env:JAVA_HOME = "C:\Program Files\Java\jdk-25"

if (-not (Test-Path "$env:JAVA_HOME\bin\java.exe")) {
    Write-Host "Error: Java not found at $env:JAVA_HOME" -ForegroundColor Red
    exit 1
}

Write-Host "Using JAVA_HOME: $env:JAVA_HOME" -ForegroundColor Green
Write-Host ""

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$wrapperJar = Join-Path $scriptDir ".mvn\wrapper\maven-wrapper.jar"
$projectDir = $scriptDir

if (-not (Test-Path $wrapperJar)) {
    Write-Host "Error: Maven wrapper jar not found at $wrapperJar" -ForegroundColor Red
    exit 1
}

Write-Host "Starting Spring Boot application..." -ForegroundColor Green
Write-Host ""

$javaExe = Join-Path $env:JAVA_HOME "bin\java.exe"

# Use argument array to properly handle paths with spaces
$arguments = @(
    "-Dmaven.multiModuleProjectDirectory=$projectDir",
    "-classpath",
    $wrapperJar,
    "org.apache.maven.wrapper.MavenWrapperMain",
    "spring-boot:run"
)

& $javaExe $arguments
