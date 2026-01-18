# Quick Start Script for Ngao Yetu Sacco Secure Backend
# This script will help you set up and start the secure backend

Write-Host "`n╔══════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   Ngao Yetu Sacco - Security Setup Wizard   ║" -ForegroundColor Cyan
Write-Host "╚══════════════════════════════════════════════╝`n" -ForegroundColor Cyan

$backendPath = "e:\Sacco Website\Sacco Website Backend"

# Check if Node.js is installed
Write-Host "🔍 Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found!" -ForegroundColor Red
    Write-Host "  Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm --version
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found!" -ForegroundColor Red
    exit 1
}

# Navigate to backend directory
Write-Host "`n📁 Navigating to backend directory..." -ForegroundColor Yellow
Set-Location $backendPath

# Check if node_modules exists
if (-Not (Test-Path "node_modules")) {
    Write-Host "`n📦 Installing dependencies..." -ForegroundColor Yellow
    Write-Host "   This may take a few minutes..." -ForegroundColor Gray
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Dependencies installed successfully!" -ForegroundColor Green
    } else {
        Write-Host "✗ Failed to install dependencies!" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✓ Dependencies already installed" -ForegroundColor Green
}

# Check if .env exists
if (-Not (Test-Path ".env")) {
    Write-Host "`n⚙️  Creating .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created from template" -ForegroundColor Green
    Write-Host "`n⚠️  IMPORTANT: Please edit .env file and change the secrets!" -ForegroundColor Red
    Write-Host "   Opening .env file in notepad..." -ForegroundColor Yellow
    Start-Sleep -Seconds 2
    notepad .env
} else {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}

# Display configuration summary
Write-Host "`n📋 Configuration Summary:" -ForegroundColor Cyan
Write-Host "   Backend Path: $backendPath" -ForegroundColor Gray
Write-Host "   Server Port: 3000" -ForegroundColor Gray
Write-Host "   Environment: Development" -ForegroundColor Gray

# Ask if user wants to start the server
Write-Host "`n"
$startServer = Read-Host "Would you like to start the server now? (Y/N)"

if ($startServer -eq "Y" -or $startServer -eq "y") {
    Write-Host "`n🚀 Starting secure backend server..." -ForegroundColor Yellow
    Write-Host "   Press Ctrl+C to stop the server`n" -ForegroundColor Gray
    
    npm run dev
} else {
    Write-Host "`n✓ Setup complete!" -ForegroundColor Green
    Write-Host "`nTo start the server later, run:" -ForegroundColor Yellow
    Write-Host "   cd '$backendPath'" -ForegroundColor Cyan
    Write-Host "   npm run dev" -ForegroundColor Cyan
    Write-Host "`nThen open: " -ForegroundColor Yellow
    Write-Host "   file:///e:/Sacco%20Website/admin-secure.html" -ForegroundColor Cyan
}
