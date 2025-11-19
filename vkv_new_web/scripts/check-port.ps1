# PowerShell script to check what process is using port 3000
# Usage: .\scripts\check-port.ps1 [port]

param(
    [int]$Port = 3000
)

Write-Host "Checking port $Port..." -ForegroundColor Yellow

$connection = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue

if ($connection) {
    $processId = $connection.OwningProcess
    $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
    
    if ($process) {
        Write-Host "Port $Port is in use by:" -ForegroundColor Red
        Write-Host "  Process Name: $($process.ProcessName)" -ForegroundColor Cyan
        Write-Host "  PID: $processId" -ForegroundColor Cyan
        Write-Host "  Path: $($process.Path)" -ForegroundColor Cyan
        Write-Host "  CPU: $($process.CPU)" -ForegroundColor Cyan
        Write-Host "  Memory: $([math]::Round($process.WorkingSet64 / 1MB, 2)) MB" -ForegroundColor Cyan
        
        $confirm = Read-Host "`nKill this process? (y/N)"
        if ($confirm -eq "y" -or $confirm -eq "Y") {
            try {
                Stop-Process -Id $processId -Force
                Write-Host "  ✓ Process $processId terminated." -ForegroundColor Green
            } catch {
                Write-Host "  ✗ Failed to kill process: $_" -ForegroundColor Red
            }
        }
    } else {
        Write-Host "Port $Port is in use by process ID $processId (process info not available)" -ForegroundColor Yellow
    }
} else {
    Write-Host "Port $Port is free." -ForegroundColor Green
}


