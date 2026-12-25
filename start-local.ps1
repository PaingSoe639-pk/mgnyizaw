# MG NYI ZAW — local webpage preview (PC + phone on same Wi‑Fi)
$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

$port = 8080
if ($args.Count -ge 1 -and $args[0] -match '^\d+$') { $port = [int]$args[0] }

# Find LAN IPv4 for phone access
$ip = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object {
    $_.IPAddress -notlike '127.*' -and
    $_.IPAddress -notlike '169.254.*' -and
    $_.PrefixOrigin -ne 'WellKnown'
  } |
  Sort-Object -Property InterfaceMetric |
  Select-Object -First 1 -ExpandProperty IPAddress

if (-not $ip) { $ip = "127.0.0.1" }

Write-Host ""
Write-Host "MG NYI ZAW local server" -ForegroundColor Cyan
Write-Host "Folder : $Root"
Write-Host "PC     : http://127.0.0.1:$port/"
Write-Host "Phone  : http://${ip}:$port/" -ForegroundColor Yellow
Write-Host "Stop   : Ctrl + C"
Write-Host ""

# Open PC browser
Start-Process "http://127.0.0.1:$port/"

python -m http.server $port --bind 0.0.0.0
