# Script to run database migration for guest orders support
# This modifies the orders table to allow user_id to be NULL

Write-Host "========================================" -ForegroundColor Green
Write-Host "WearHouse Database Migration" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "This script will modify the orders table to support guest orders." -ForegroundColor Yellow
Write-Host ""

$password = Read-Host "Enter MySQL root password" -AsSecureString
$passwordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($password))

$migrationFile = Join-Path $PSScriptRoot "src\main\resources\migration-simple.sql"

if (Test-Path $migrationFile) {
    $content = Get-Content $migrationFile -Raw
    $content | mysql -u root -p$passwordPlain wearhouse
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "Migration completed successfully!" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
    } else {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Red
        Write-Host "Migration failed. Please check the error above." -ForegroundColor Red
        Write-Host "========================================" -ForegroundColor Red
    }
} else {
    Write-Host "Migration file not found: $migrationFile" -ForegroundColor Red
}

