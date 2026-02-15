# Startup script for LushBot

Write-Host "Starting LushBot Application..." -ForegroundColor Cyan

$root = Get-Location

# 1. Start Backend in a new window
Write-Host "Launching Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend'; .\.venv\Scripts\python.exe ask.py"

# Wait a moment for backend to initialize
Start-Sleep -Seconds 3

# 2. Start Frontend in a new window
Write-Host "Launching Frontend Dev Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\frontend'; npm run dev"

Write-Host "Done! Please check the new windows." -ForegroundColor Cyan
