@echo off
REM Script to run database migration for guest orders support
REM This modifies the orders table to allow user_id to be NULL

echo ========================================
echo WearHouse Database Migration
echo ========================================
echo.
echo This script will modify the orders table to support guest orders.
echo.
echo Please enter your MySQL root password when prompted.
echo.

mysql -u root -p wearhouse < src\main\resources\migration-simple.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo Migration completed successfully!
    echo ========================================
) else (
    echo.
    echo ========================================
    echo Migration failed. Please check the error above.
    echo ========================================
)

pause

