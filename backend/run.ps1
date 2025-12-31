# Helper script to run Spring Boot with auto-detected Java
# This script automatically finds Java and sets JAVA_HOME

# Try to find Java installation
$javaPath = Get-Command java -ErrorAction SilentlyContinue

if (-not $javaPath) {
    Write-Host "Error: Java not found in PATH" -ForegroundColor Red
    Write-Host "Please install Java 17+ or add it to your PATH" -ForegroundColor Red
    exit 1
}

# Try to get JAVA_HOME from registry (most reliable)
$javaHome = $null
$registryPaths = @(
    "HKLM:\SOFTWARE\JavaSoft\Java Development Kit",
    "HKLM:\SOFTWARE\JavaSoft\JDK"
)

foreach ($regPath in $registryPaths) {
    if (Test-Path $regPath) {
        $jdkKeys = Get-ChildItem $regPath -ErrorAction SilentlyContinue
        foreach ($key in $jdkKeys) {
            $javaHomeValue = Get-ItemProperty -Path $key.PSPath -Name "JavaHome" -ErrorAction SilentlyContinue
            if ($javaHomeValue) {
                $javaHome = $javaHomeValue.JavaHome
                break
            }
        }
        if ($javaHome) { break }
    }
}

# If registry method failed, try to extract from java.exe path
if (-not $javaHome) {
    $javaExePath = $javaPath.Path
    $javaBinDir = Split-Path $javaExePath -Parent
    $javaHome = Split-Path $javaBinDir -Parent
}

# Try common installation paths if still not found
if (-not $javaHome -or -not (Test-Path "$javaHome\bin\java.exe")) {
    # Try to find any JDK in Program Files\Java
    $javaDirs = Get-ChildItem "C:\Program Files\Java" -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "jdk-*" }
    if ($javaDirs) {
        foreach ($dir in $javaDirs | Sort-Object Name -Descending) {
            $jdkPath = $dir.FullName
            if (Test-Path "$jdkPath\bin\java.exe") {
                $javaHome = $jdkPath
                break
            }
        }
    }
    
    # If still not found, try common paths
    if (-not $javaHome -or -not (Test-Path "$javaHome\bin\java.exe")) {
        $commonPaths = @(
            "C:\Program Files\Java\jdk-25",
            "C:\Program Files\Java\jdk-24",
            "C:\Program Files\Java\jdk-23",
            "C:\Program Files\Java\jdk-22",
            "C:\Program Files\Java\jdk-21",
            "C:\Program Files\Java\jdk-17",
            "C:\Program Files (x86)\Java\jdk-25",
            "C:\Program Files (x86)\Java\jdk-21",
            "C:\Program Files (x86)\Java\jdk-17"
        )
        
        foreach ($path in $commonPaths) {
            if (Test-Path "$path\bin\java.exe") {
                $javaHome = $path
                break
            }
        }
    }
}

# Verify JAVA_HOME is valid
if (-not $javaHome -or -not (Test-Path "$javaHome\bin\java.exe")) {
    Write-Host "Error: Could not automatically detect JAVA_HOME" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please set JAVA_HOME manually:" -ForegroundColor Yellow
    Write-Host "  `$env:JAVA_HOME = 'C:\Program Files\Java\jdk-25'" -ForegroundColor Yellow
    Write-Host "  (Adjust the path to match your Java installation)" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

Write-Host "Using JAVA_HOME: $javaHome" -ForegroundColor Green
Write-Host ""

# Set JAVA_HOME and run Maven Wrapper
$env:JAVA_HOME = $javaHome
& .\mvnw.cmd $args

