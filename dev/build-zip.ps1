$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$root = Split-Path -Parent $PSScriptRoot
$appDir = Join-Path $root 'app'
$outDir = Join-Path $root 'dev\dist'
$zipPath = Join-Path $outDir 'Lisan-ul-Quran-App.zip'

if (-not (Test-Path $appDir)) {
  throw "Missing app folder at $appDir"
}

New-Item -ItemType Directory -Force -Path $outDir | Out-Null
if (Test-Path $zipPath) {
  Remove-Item $zipPath -Force
}

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($appDir, $zipPath, [System.IO.Compression.CompressionLevel]::Optimal, $false)
$sizeKB = [Math]::Round((Get-Item $zipPath).Length / 1KB, 1)
Write-Host "Built shareable archive: $zipPath ($sizeKB KB)"
