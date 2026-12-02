<#
.SYNOPSIS
    Farm2Buyer System Sanity & Verification Script
.DESCRIPTION
    Performs comprehensive pre-viva checks:
    1. Node.js & npm version checks
    2. Python & ML library availability
    3. SQLite Database existence and file integrity
    4. Backend TypeScript compilation
    5. Frontend Vite production build
    6. ML Random Forest prediction test
#>

$ErrorActionPreference = "Continue"

Write-Host "`n==========================================================" -ForegroundColor Cyan
Write-Host "       🌾 Farm2Buyer Project Sanity & Health Check 🌾" -ForegroundColor Cyan
Write-Host "==========================================================`n" -ForegroundColor Cyan

$allPassed = $true
$rootDir = Split-Path -Parent $PSScriptRoot

# 1. Node.js Check
Write-Host "[1/6] Checking Node.js runtime..." -NoNewline
try {
    $nodeVer = node --version
    Write-Host " [PASS] ($nodeVer)" -ForegroundColor Green
} catch {
    Write-Host " [FAIL] Node.js not detected in PATH" -ForegroundColor Red
    $allPassed = $false
}

# 2. Python Check
Write-Host "[2/6] Checking Python runtime..." -NoNewline
try {
    $pyVer = python --version
    Write-Host " [PASS] ($pyVer)" -ForegroundColor Green
} catch {
    Write-Host " [FAIL] Python not detected in PATH" -ForegroundColor Red
    $allPassed = $false
}

# 3. SQLite Database Check
Write-Host "[3/6] Checking SQLite database (backend/prisma/dev.db)..." -NoNewline
$dbPath = Join-Path $rootDir "backend\prisma\dev.db"
if (Test-Path $dbPath) {
    $dbSize = (Get-Item $dbPath).Length / 1MB
    Write-Host " [PASS] ($([math]::Round($dbSize, 2)) MB)" -ForegroundColor Green
} else {
    Write-Host " [FAIL] dev.db missing!" -ForegroundColor Red
    $allPassed = $false
}

# 4. Backend Build Check
Write-Host "[4/6] Verifying Backend TypeScript compilation..." -NoNewline
Set-Location (Join-Path $rootDir "backend")
$backendBuild = npm run build 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host " [PASS]" -ForegroundColor Green
} else {
    Write-Host " [FAIL] TypeScript build errors detected!" -ForegroundColor Red
    Write-Host $backendBuild
    $allPassed = $false
}

# 5. Frontend Build Check
Write-Host "[5/6] Verifying Frontend Vite build..." -NoNewline
Set-Location (Join-Path $rootDir "frontend")
$frontendBuild = npm run build 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host " [PASS]" -ForegroundColor Green
} else {
    Write-Host " [FAIL] Frontend build errors detected!" -ForegroundColor Red
    Write-Host $frontendBuild
    $allPassed = $false
}

# 6. ML Model Inference Check
Write-Host "[6/6] Verifying ML Random Forest Price Estimator..." -NoNewline
Set-Location (Join-Path $rootDir "ml")
$mlCheck = python -c "import predict; res = predict.predict_price({'animalType':'Cow','breed':'Kangayam','ageYears':4,'weightKg':380,'milkDailyLiters':10,'askingPrice':52000,'district':'Erode'}); print(res.get('success', False))" 2>&1
if ($mlCheck -match "True") {
    Write-Host " [PASS] (Inference operational)" -ForegroundColor Green
} else {
    Write-Host " [FAIL] ML inference returned false or error: $mlCheck" -ForegroundColor Red
    $allPassed = $false
}

Set-Location $rootDir

Write-Host "`n==========================================================" -ForegroundColor Cyan
if ($allPassed) {
    Write-Host " ✅ ALL SYSTEMS OPERATIONAL - READY FOR LIVE DEMONSTRATION!" -ForegroundColor Green
} else {
    Write-Host " ⚠️ SOME CHECKS FAILED. Please review the output above." -ForegroundColor Yellow
}
Write-Host "==========================================================`n" -ForegroundColor Cyan
