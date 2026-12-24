$ErrorActionPreference = "SilentlyContinue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsPath = Join-Path $root "cartridges.js"
$imgDir = Join-Path $root "images"
New-Item -ItemType Directory -Force -Path $imgDir | Out-Null

$raw = Get-Content $jsPath -Raw -Encoding UTF8
$matches = [regex]::Matches($raw, 'id:\s*"([^"]+)",\s*brand:\s*"([^"]+)",\s*name:\s*"(?:[^"\\]|\\.)*",\s*partNumber:\s*"([^"]+)"')

Write-Output "Found $($matches.Count) cartridges in cartridges.js"

$headers = @{
  "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
  "Accept-Language" = "en-CA,en;q=0.9"
}

$downloaded = 0
$skipped = 0
$failed = @()

foreach ($m in $matches) {
  $id = $m.Groups[1].Value
  $brand = $m.Groups[2].Value
  $part = ($m.Groups[3].Value -split '/|\(|\+')[0].Trim()
  $dest = Join-Path $imgDir "$id.jpg"

  if ((Test-Path $dest) -and ((Get-Item $dest).Length -gt 3500)) {
    $skipped++
    continue
  }

  $query = [uri]::EscapeDataString("$brand $part plumbing cartridge")
  $searchUrl = "https://www.bing.com/images/search?q=$query&form=HDRSC2"
  $saved = $false

  try {
    $resp = Invoke-WebRequest -Uri $searchUrl -Headers $headers -TimeoutSec 10 -UseBasicParsing
    $html = $resp.Content
    $imgMatches = [regex]::Matches($html, 'murl&quot;:&quot;(https?://[^&]+?)&quot;')
    $candidates = @()
    foreach ($im in $imgMatches) {
      $u = $im.Groups[1].Value
      if ($u -match '\.(jpg|jpeg|png|webp)(\?|$)' -and $u -notmatch 'logo|icon|banner|youtube|tiktok|pinterest') {
        $candidates += $u
      }
      if ($candidates.Count -ge 5) { break }
    }
    # Add Bing cached thumbnail URLs as reliable fallback if origin blocks direct download
    $thumbMatches = [regex]::Matches($html, 'turl&quot;:&quot;(https?://tse\d+\.mm\.bing\.net/th\?[^&]+?)&quot;')
    foreach ($tm in $thumbMatches) {
      $candidates += ($tm.Groups[1].Value -replace '&amp;','&')
      if ($candidates.Count -ge 8) { break }
    }

    foreach ($url in $candidates) {
      try {
        $imgResp = Invoke-WebRequest -Uri $url -Headers $headers -TimeoutSec 8 -UseBasicParsing
        $ct = $imgResp.Headers["Content-Type"]
        if ($imgResp.RawContentLength -gt 3500 -and ($ct -match 'image/' -or $url -match '\.(jpg|jpeg|png|webp)')) {
          [System.IO.File]::WriteAllBytes($dest, $imgResp.Content)
          $downloaded++
          $saved = $true
          Write-Output "[OK] $id <- $brand $part"
          break
        }
      } catch {}
    }
  } catch {}

  if (-not $saved) {
    $failed += "$id ($brand $part)"
    Write-Output "[MISS] $id ($brand $part)"
  }
}

Write-Output "----------------------------------------"
Write-Output "DONE: Downloaded=$downloaded | Skipped=$skipped | Missing=$($failed.Count)"
if ($failed.Count -gt 0) {
  Write-Output "Missing items: $($failed -join ', ')"
}
