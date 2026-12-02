<#
.SYNOPSIS
    Starts Farm2Buyer development environment (Frontend + Backend).
.DESCRIPTION
    Runs both the Vite React frontend and Express backend concurrently.
    Frontend: http://localhost:5173
    Backend : http://localhost:5000
    Health  : http://localhost:5000/api/health
#>

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "      🌾 Starting Farm2Buyer Development Environment 🌾" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
Write-Host " Frontend : http://localhost:5173" -ForegroundColor Cyan
Write-Host " Backend  : http://localhost:5000" -ForegroundColor Cyan
Write-Host " Health   : http://localhost:5000/api/health" -ForegroundColor Cyan
Write-Host " Press Ctrl+C in this terminal to stop both servers." -ForegroundColor Yellow
Write-Host "==========================================================" -ForegroundColor Green

# Set working directory to project root
$rootDir = Split-Path -Parent $PSScriptRoot
Set-Location $rootDir

# Run concurrently via root npm dev script
npm run dev
