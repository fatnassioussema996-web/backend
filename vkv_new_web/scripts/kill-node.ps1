# PowerShell script to kill all Node.js processes
# Usage: .\scripts\kill-node.ps1

Write-Host "Searching for Node.js processes..." -ForegroundColor Yellow

$nodeProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue

if ($nodeProcesses) {
    Write-Host "Found $($nodeProcesses.Count) Node.js process(es):" -ForegroundColor Yellow
    foreach ($proc in $nodeProcesses) {
        Write-Host "  - PID: $($proc.Id), CPU: $($proc.CPU), Memory: $([math]::Round($proc.WorkingSet64 / 1MB, 2)) MB" -ForegroundColor Cyan
    }
    
    $confirm = Read-Host "Kill all Node.js processes? (y/N)"
    if ($confirm -eq "y" -or $confirm -eq "Y") {
        foreach ($proc in $nodeProcesses) {
            try {
                Stop-Process -Id $proc.Id -Force
                Write-Host "  ✓ Killed process $($proc.Id)" -ForegroundColor Green
            } catch {
                Write-Host "  ✗ Failed to kill process $($proc.Id): $_" -ForegroundColor Red
            }
        }
        Write-Host "`nAll Node.js processes terminated." -ForegroundColor Green
    } else {
        Write-Host "Cancelled." -ForegroundColor Yellow
    }
} else {
    Write-Host "No Node.js processes found." -ForegroundColor Green
}


