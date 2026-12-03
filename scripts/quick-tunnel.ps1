param(
  [int]$ProxyPort = 8080,
  [int]$WebPort = 3000,
  [int]$ApiPort = 4000,
  [string]$CloudflaredPath = 'D:\tools\cloudflared\cloudflared.exe'
)

$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot

function Resolve-Cloudflared {
  if (Test-Path $CloudflaredPath) { return $CloudflaredPath }
  $inPath = Get-Command cloudflared -ErrorAction SilentlyContinue
  if ($inPath) { return $inPath.Source }
  return $null
}

function Stop-ProcessTree([System.Diagnostics.Process]$Proc) {
  if ($null -eq $Proc) { return }
  try {
    if (-not $Proc.HasExited) {
      & taskkill /T /F /PID $Proc.Id 2>$null | Out-Null
    }
  } catch {
    # Ignore if process already exited
  }
}

$cloudflaredExe = Resolve-Cloudflared
if (-not $cloudflaredExe) {
  Write-Host ''
  Write-Host '[!] Chua tim thay cloudflared.exe.' -ForegroundColor Yellow
  Write-Host 'Tai ban portable (khong can cai dat) bang lenh sau:' -ForegroundColor Cyan
  Write-Host '  New-Item -ItemType Directory -Force -Path "D:\tools\cloudflared" | Out-Null'
  Write-Host '  Invoke-WebRequest -Uri "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile "D:\tools\cloudflared\cloudflared.exe"'
  Write-Host ''
  exit 1
}

$apiEntry = Join-Path $repoRoot 'apps\api\dist\main.js'
$webBuildId = Join-Path $repoRoot 'apps\web\.next\BUILD_ID'
if (-not (Test-Path $apiEntry) -or -not (Test-Path $webBuildId)) {
  Write-Host '[!] Chua co ban build production cho API hoac Web. Hay chay: pnpm build' -ForegroundColor Yellow
  exit 1
}

# Read AUTH_SECRET from root .env if present; otherwise generate an ephemeral session secret.
$envFile = Join-Path $repoRoot '.env'
$hasAuthSecret = $false
if (Test-Path $envFile) {
  $envText = Get-Content -Raw $envFile
  if ($envText -match '(?m)^\s*AUTH_SECRET\s*=\s*\S+') {
    $hasAuthSecret = $true
  }
}

$children = @()
$tunnelLog = Join-Path $env:TEMP ("duoquest-quick-tunnel-" + $PID + ".log")
$tunnelErr = Join-Path $env:TEMP ("duoquest-quick-tunnel-" + $PID + ".err.log")

try {
  Write-Host '[1/4] Khoi dong Local Tunnel Proxy (127.0.0.1:' -NoNewline -ForegroundColor Cyan
  Write-Host "$ProxyPort)..." -ForegroundColor Cyan
  $proxyPsi = New-Object System.Diagnostics.ProcessStartInfo
  $proxyPsi.FileName = 'node'
  $proxyPsi.Arguments = "`"$repoRoot\scripts\tunnel-proxy.mjs`""
  $proxyPsi.WorkingDirectory = $repoRoot
  $proxyPsi.UseShellExecute = $false
  $proxyPsi.EnvironmentVariables['TUNNEL_PROXY_PORT'] = "$ProxyPort"
  $proxyPsi.EnvironmentVariables['WEB_PORT'] = "$WebPort"
  $proxyPsi.EnvironmentVariables['API_PORT'] = "$ApiPort"
  $proxyProc = [System.Diagnostics.Process]::Start($proxyPsi)
  $children += $proxyProc

  Write-Host '[2/4] Mo Cloudflare Quick Tunnel...' -ForegroundColor Cyan
  $cfProc = Start-Process -FilePath $cloudflaredExe `
    -ArgumentList "tunnel --url http://127.0.0.1:$ProxyPort --no-autoupdate" `
    -RedirectStandardOutput $tunnelLog `
    -RedirectStandardError $tunnelErr `
    -NoNewWindow -PassThru
  $children += $cfProc

  $tunnelUrl = $null
  $deadline = (Get-Date).AddSeconds(30)
  while ((Get-Date) -lt $deadline) {
    Start-Sleep -Milliseconds 400
    foreach ($logPath in @($tunnelErr, $tunnelLog)) {
      if (Test-Path $logPath) {
        $content = Get-Content -Raw $logPath -ErrorAction SilentlyContinue
        if ($content -match 'https://[a-z0-9-]+\.trycloudflare\.com') {
          $tunnelUrl = $Matches[0]
          break
        }
      }
    }
    if ($tunnelUrl) { break }
    if ($cfProc.HasExited) { break }
  }

  if (-not $tunnelUrl) {
    Write-Host '[!] Khong lay duoc URL tu cloudflared sau 30 giay.' -ForegroundColor Red
    if (Test-Path $tunnelErr) { Get-Content $tunnelErr | Select-Object -Last 15 }
    exit 1
  }

  Write-Host "[3/4] Khoi dong DuoQuest API & Web cho $tunnelUrl ..." -ForegroundColor Cyan

  $apiPsi = New-Object System.Diagnostics.ProcessStartInfo
  $apiPsi.FileName = 'node'
  $apiPsi.Arguments = "`"$apiEntry`""
  $apiPsi.WorkingDirectory = $repoRoot
  $apiPsi.UseShellExecute = $false
  $apiPsi.EnvironmentVariables['NODE_ENV'] = 'production'
  $apiPsi.EnvironmentVariables['API_HOST'] = '127.0.0.1'
  $apiPsi.EnvironmentVariables['API_PORT'] = "$ApiPort"
  $apiPsi.EnvironmentVariables['WEB_ORIGINS'] = $tunnelUrl
  $apiPsi.EnvironmentVariables['AUTH_WEB_ORIGIN'] = $tunnelUrl
  $apiPsi.EnvironmentVariables['TRUST_PROXY_MODE'] = 'cloudflare'
  $apiPsi.EnvironmentVariables['AUTH_COOKIE_SECURE'] = 'true'
  $apiPsi.EnvironmentVariables['ENABLE_SWAGGER'] = 'false'
  if (-not $hasAuthSecret) {
    $ephemeralSecret = (& node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))").Trim()
    $apiPsi.EnvironmentVariables['AUTH_SECRET'] = $ephemeralSecret
    Write-Host '  (Luu y: dang dung AUTH_SECRET tam thoi cho phien test vi .env chua co AUTH_SECRET)' -ForegroundColor DarkYellow
  }
  $apiProc = [System.Diagnostics.Process]::Start($apiPsi)
  $children += $apiProc

  $webPsi = New-Object System.Diagnostics.ProcessStartInfo
  $webPsi.FileName = 'cmd.exe'
  $webPsi.Arguments = "/c pnpm --filter @duoquest/web exec next start --hostname 127.0.0.1 --port $WebPort"
  $webPsi.WorkingDirectory = $repoRoot
  $webPsi.UseShellExecute = $false
  $webPsi.EnvironmentVariables['NODE_ENV'] = 'production'
  $webProc = [System.Diagnostics.Process]::Start($webPsi)
  $children += $webProc

  Write-Host '[4/4] Dang kiem tra suc khoe API...' -ForegroundColor Cyan
  $healthy = $false
  for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 500
    try {
      $resp = Invoke-WebRequest -Uri "http://127.0.0.1:$ProxyPort/api/health" -UseBasicParsing -TimeoutSec 2
      if ($resp.StatusCode -eq 200) {
        $healthy = $true
        break
      }
    } catch {
      # Wait for API boot
    }
  }

  Write-Host ''
  Write-Host '================================================================' -ForegroundColor Green
  Write-Host '  DUOQUEST QUICK TUNNEL DA SAN SANG!' -ForegroundColor Green
  Write-Host "  Link choi game : $tunnelUrl" -ForegroundColor White
  Write-Host "  Health check   : $tunnelUrl/api/health" -ForegroundColor Gray
  if (-not $healthy) {
    Write-Host '  [Canh bao] API chua phan hoi /api/health - kiem tra PostgreSQL (pnpm db:up).' -ForegroundColor Yellow
  }
  Write-Host '  Nhan Ctrl + C trong cua so nay de TAT toan bo Tunnel + Server.' -ForegroundColor Yellow
  Write-Host '================================================================' -ForegroundColor Green
  Write-Host ''

  while (-not $cfProc.HasExited -and -not $apiProc.HasExited -and -not $webProc.HasExited) {
    Start-Sleep -Seconds 1
  }
} finally {
  Write-Host ''
  Write-Host 'Dang dung Tunnel, Proxy, Web va API...' -ForegroundColor Yellow
  foreach ($proc in $children) {
    Stop-ProcessTree $proc
  }
  Remove-Item -Force $tunnelLog, $tunnelErr -ErrorAction SilentlyContinue
  Write-Host 'Da tat sach toan bo tien trinh.' -ForegroundColor Green
}

