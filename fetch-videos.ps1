$ErrorActionPreference = "SilentlyContinue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsPath = Join-Path $root "cartridges.js"
$outPath = Join-Path $root "videos.js"

$raw = Get-Content $jsPath -Raw -Encoding UTF8
$cartMatches = [regex]::Matches($raw, 'id:\s*"([^"]+)",\s*brand:\s*"([^"]+)",\s*name:\s*"((?:[^"\\]|\\.)*)",\s*partNumber:\s*"([^"]+)"')

Write-Output "Found $($cartMatches.Count) cartridges in cartridges.js"

$headers = @{
  "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
  "Accept-Language" = "en-US,en;q=0.9"
}

$trustedChannels = 'moen|delta|kohler|grohe|hansgrohe|symmons|sloan|zurn|toto|pfister|brizo|american standard|riobel|rohl|perrin|rubinet|blanco|franke|bradley|lawler|powers|leonard|watts|supplyhouse|ferguson|this old house|repair clinic|danco|chicago faucets|t&s brass|amati|wolseley|plumb|faucet'

$results = [ordered]@{}
$verifiedCount = 0
$missCount = 0

function Normalize-Token([string]$s) {
  return ($s.ToLower() -replace '[^a-z0-9]', '')
}

function Esc-Js([string]$s) {
  if (-not $s) { return "" }
  return ($s -replace '\\', '\\' -replace '"', '\"' -replace "`r|`n", ' ').Trim()
}

$idx = 0
foreach ($m in $cartMatches) {
  $idx++
  $id = $m.Groups[1].Value
  $brand = $m.Groups[2].Value
  $partRaw = $m.Groups[4].Value
  $partClean = ($partRaw -split '/|\(|\+')[0].Trim()
  $partNorm = Normalize-Token $partClean
  $brandFirst = (($brand -split '/|&')[0]).Trim().ToLower()
  $brandNorm = Normalize-Token $brandFirst

  # Build primary search query
  $query = [uri]::EscapeDataString("$brandFirst $partClean cartridge replacement")
  $searchUrl = "https://www.youtube.com/results?search_query=$query"

  $best = $null
  $bestScore = 0

  try {
    $resp = Invoke-WebRequest -Uri $searchUrl -Headers $headers -TimeoutSec 10 -UseBasicParsing
    $html = $resp.Content
    # Extract ytInitialData JSON
    $jm = [regex]::Match($html, 'var ytInitialData = (\{.*?\});</script>')
    if (-not $jm.Success) {
      $jm = [regex]::Match($html, 'ytInitialData\s*=\s*(\{.*?\});')
    }
    if ($jm.Success) {
      $data = $jm.Groups[1].Value | ConvertFrom-Json
      $sections = $data.contents.twoColumnSearchResultsRenderer.primaryContents.sectionListRenderer.contents
      $checked = 0
      foreach ($sec in $sections) {
        $items = $sec.itemSectionRenderer.contents
        if (-not $items) { continue }
        foreach ($it in $items) {
          $vr = $it.videoRenderer
          if (-not $vr -or -not $vr.videoId) { continue }
          $checked++
          if ($checked -gt 10) { break }

          $vid = $vr.videoId
          $title = ""
          if ($vr.title.runs) { $title = ($vr.title.runs | ForEach-Object { $_.text }) -join "" }
          elseif ($vr.title.simpleText) { $title = $vr.title.simpleText }

          $channel = ""
          if ($vr.ownerText.runs) { $channel = ($vr.ownerText.runs | ForEach-Object { $_.text }) -join "" }
          elseif ($vr.longBylineText.runs) { $channel = ($vr.longBylineText.runs | ForEach-Object { $_.text }) -join "" }

          # Skip YouTube Shorts / non-English (Cyrillic/CJK) titles
          $dur = ""
          if ($vr.lengthText.simpleText) { $dur = $vr.lengthText.simpleText }
          if (-not $title) { continue }
          if ($title -match '[\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0600-\u06FF]') { continue }

          $tLower = $title.ToLower()
          $tNorm = Normalize-Token $title
          $cLower = $channel.ToLower()

          # Mandatory plumbing context in title or channel (prevents false matches like 'White Crane Vlog CR5')
          $plumbingCtx = 'cartridge|valve|faucet|shower|tub|toilet|urinal|flushometer|plumb|stem|diaphragm|piston|mixer|thermostat|spool|diverter|mixing|solenoid|spindle|seat|washer|bonnet|moen|delta|kohler|grohe|hansgrohe|symmons|sloan|zurn|pfister|brizo|riobel|rohl|perrin|rubinet|blanco|franke|bradley|lawler|powers|leonard|watts|waltec|emco|belanger|baril|aquabrass|danze|gerber|chicago|speakman|dornbracht|hansa|sterling|mixet|valley|t&s'
          if ($tLower -notmatch $plumbingCtx -and $cLower -notmatch $plumbingCtx) { continue }
          # Require strict plumbing action/part word in title itself
          if ($tLower -notmatch 'cartridge|valve|faucet|shower|tub|toilet|urinal|flushometer|plumb|stem|diaphragm|piston|mixer|thermostat|spool|diverter|mixing|solenoid|spindle|repair|replace|install|rebuild|disassembl|remove|leak') { continue }

          # Require exact part number token match in title (at least 3 chars)
          if ($partNorm.Length -lt 3 -or $tNorm -notmatch [regex]::Escape($partNorm)) {
            continue
          }

          $score = 50
          if ($brandNorm.Length -ge 3 -and $tNorm -match [regex]::Escape($brandNorm)) { $score += 20 }
          if ($tLower -match 'replace|install|repair|change|remove|disassembl|rebuild|fix|how to|service|cartridge|stem|valve|diaphragm') { $score += 20 }
          if ($cLower -match $trustedChannels) { $score += 15 }
          if ($dur -match '^\d+:\d+$') {
            $parts = $dur.Split(':')
            $secs = ([int]$parts[0]) * 60 + [int]$parts[1]
            if ($secs -ge 60 -and $secs -le 1200) { $score += 10 }
          }

          if ($score -gt $bestScore) {
            $bestScore = $score
            $best = @{
              id = $vid
              url = "https://www.youtube.com/watch?v=$vid"
              title = $title
              channel = $channel
              duration = $dur
              score = $score
            }
          }
        }
      }
    }
  } catch {}

  if ($best -and $best.score -ge 90) {
    $results[$id] = $best
    $verifiedCount++
    Write-Output "[OK $idx/$($cartMatches.Count)] $id <- $($best.channel) | $($best.title) ($($best.url))"
  } else {
    $missCount++
    Write-Output "[MISS $idx/$($cartMatches.Count)] $id ($brand $partClean)"
  }
}

# Write JS output
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("// Verified direct YouTube install/replacement videos matched by exact OEM part number")
[void]$sb.AppendLine("// Generated by fetch-videos.ps1 — unverified SKUs safely fall back to YouTube search in index.html")
[void]$sb.AppendLine("window.CARTRIDGE_VIDEOS = {")
$keys = @($results.Keys)
for ($k = 0; $k -lt $keys.Count; $k++) {
  $key = $keys[$k]
  $v = $results[$key]
  $comma = if ($k -lt $keys.Count - 1) { "," } else { "" }
  [void]$sb.AppendLine("  `"$key`": { url: `"$($v.url)`", title: `"$(Esc-Js $v.title)`", channel: `"$(Esc-Js $v.channel)`", duration: `"$(Esc-Js $v.duration)`" }$comma")
}
[void]$sb.AppendLine("};")
[System.IO.File]::WriteAllText($outPath, $sb.ToString(), [System.Text.UTF8Encoding]::new($false))

Write-Output "----------------------------------------"
Write-Output "DONE: VerifiedDirectVideos=$verifiedCount | FallbackToSearch=$missCount | Total=$($cartMatches.Count)"
