# AR LAB - Offline Local Server (Zero dependencies, built-in Windows PowerShell)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path $PSScriptRoot).Path

$listener = $null
$port = 0
foreach ($candidate in @(8080, 8081, 8082, 8083, 8084, 8085)) {
  try {
    $tryListener = New-Object System.Net.HttpListener
    $tryListener.Prefixes.Add("http://localhost:$candidate/")
    $tryListener.Start()
    $listener = $tryListener
    $port = $candidate
    break
  } catch {
    if ($tryListener) {
      try { $tryListener.Close() } catch {}
    }
  }
}

if (-not $listener) {
  Write-Host 'Khong mo duoc cong localhost (8080-8085). Hay dong ung dung dang chiem cong roi thu lai.' -ForegroundColor Red
  Read-Host 'Nhan Enter de thoat'
  exit 1
}

$url = "http://localhost:$port/"
Write-Host ''
Write-Host '============================================================' -ForegroundColor Cyan
Write-Host '   AR LAB - CHE DO CHAY OFFLINE (KHONG CAN INTERNET)' -ForegroundColor Green
Write-Host "   Thu muc : $root"
Write-Host "   Dia chi : $url" -ForegroundColor Yellow
Write-Host '   Luu y   : Giu nguyen cua so nay khi dang su dung.'
Write-Host '             Nhan Ctrl+C hoac dong cua so khi dung xong.'
Write-Host '============================================================' -ForegroundColor Cyan
Write-Host ''

$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.mjs'  = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
  '.mp3'  = 'audio/mpeg'
  '.wav'  = 'audio/wav'
  '.ogg'  = 'audio/ogg'
  '.wasm' = 'application/wasm'
  '.task' = 'application/octet-stream'
  '.woff' = 'font/woff'
  '.woff2'= 'font/woff2'
  '.ttf'  = 'font/ttf'
  '.md'   = 'text/markdown; charset=utf-8'
}

Start-Process $url | Out-Null

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $reqPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrEmpty($reqPath)) { $reqPath = 'index.html' }
      $fullPath = [IO.Path]::GetFullPath((Join-Path $root ($reqPath -replace '/', '\')))
      $ctx.Response.AddHeader('X-Content-Type-Options', 'nosniff')

      if ((Test-Path $fullPath -PathType Leaf) -and $fullPath.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
        $ext = [IO.Path]::GetExtension($fullPath).ToLowerInvariant()
        $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }
        $bytes = [IO.File]::ReadAllBytes($fullPath)
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $ctx.Response.StatusCode = 404
        $msg = [Text.Encoding]::UTF8.GetBytes('Not Found')
        $ctx.Response.ContentLength64 = $msg.Length
        $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
      }
    } catch {
      # Ignore client disconnect / cancelled streaming reads cleanly
    } finally {
      try { $ctx.Response.Close() } catch {}
    }
  }
} finally {
  try { $listener.Stop(); $listener.Close() } catch {}
}
