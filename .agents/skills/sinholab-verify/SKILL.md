---
name: sinholab-verify
description: >-
  Run static syntax, delimiter balance, PWA offline precache, and localhost HTTP
  verification for SinHoLab on Windows PowerShell 5.1 without Node.js. Use after
  editing js/*.js, styles.css, index.html, sw.js, manifest.json, or mo_offline.ps1.
---

# SinHoLab Static & Localhost Verification

All commands run in **Windows PowerShell 5.1** from the repository root (`sinholab`). Never assume `node`, `npm`, `python`, or POSIX tools.

## Steps

1. **Full-file JS delimiter & template-literal check** (for every edited `js/*.js` file):
   ```powershell
   foreach ($f in @('js/app.js')) {
     $text = [IO.File]::ReadAllText((Resolve-Path $f), [Text.Encoding]::UTF8)
     $brace = 0; $paren = 0; $bracket = 0; $i = 0; $len = $text.Length; $state = 'code'; $lastSig = ''
     $tplStack = New-Object System.Collections.Generic.Stack[int]
     while ($i -lt $len) {
       $c = $text[$i]; $n = if ($i + 1 -lt $len) { $text[$i + 1] } else { [char]0 }
       if ($state -eq 'code') {
         if ($c -eq '/' -and $n -eq '/') { $state = 'lc'; $i += 2; continue }
         if ($c -eq '/' -and $n -eq '*') { $state = 'bc'; $i += 2; continue }
         if ($c -eq '/' -and ($lastSig -in @('','(','[','{',',',';','=',':','!','&','|','?','+','-','*','%','~','^','<','>'))) { $state = 'rx'; $i++; continue }
         if ($c -eq "'") { $state = 'sq'; $i++; continue }
         if ($c -eq '"') { $state = 'dq'; $i++; continue }
         if ($c -eq '`') { $state = 'bt'; $i++; continue }
         if ($c -eq '{') { $brace++ }
         elseif ($c -eq '}') {
           if ($tplStack.Count -gt 0 -and $brace -eq $tplStack.Peek()) { [void]$tplStack.Pop(); $state = 'bt'; $i++; continue }
           $brace--
         }
         elseif ($c -eq '(') { $paren++ } elseif ($c -eq ')') { $paren-- }
         elseif ($c -eq '[') { $bracket++ } elseif ($c -eq ']') { $bracket-- }
         if (-not [char]::IsWhiteSpace($c)) { $lastSig = [string]$c }
       } elseif ($state -eq 'lc') { if ($c -eq "`n") { $state = 'code' } }
       elseif ($state -eq 'bc') { if ($c -eq '*' -and $n -eq '/') { $state = 'code'; $i += 2; continue } }
       elseif ($state -eq 'sq') { if ($c -eq '\') { $i += 2; continue }; if ($c -eq "'") { $state = 'code'; $lastSig = "'" } }
       elseif ($state -eq 'dq') { if ($c -eq '\') { $i += 2; continue }; if ($c -eq '"') { $state = 'code'; $lastSig = '"' } }
       elseif ($state -eq 'rx') { if ($c -eq '\') { $i += 2; continue }; if ($c -eq '/') { $state = 'code'; $lastSig = '/' } }
       elseif ($state -eq 'bt') {
         if ($c -eq '\') { $i += 2; continue }
         if ($c -eq '$' -and $n -eq '{') { $tplStack.Push($brace); $state = 'code'; $lastSig = '{'; $i += 2; continue }
         if ($c -eq '`') { $state = 'code'; $lastSig = '`' }
       }
       $i++
     }
     "$f : state=$state brace=$brace paren=$paren bracket=$bracket tpl=$($tplStack.Count)"
   }
   ```
   Require `state=code brace=0 paren=0 bracket=0 tpl=0` for every checked file.

2. **CSS brace balance check** (when `styles.css` changes):
   ```powershell
   $css = [IO.File]::ReadAllText((Resolve-Path 'styles.css'), [Text.Encoding]::UTF8)
   $open = ([regex]::Matches($css, '\{')).Count
   $close = ([regex]::Matches($css, '\}')).Count
   "styles.css: open=$open close=$close diff=$($open - $close)"
   ```
   Require `diff=0`.

3. **PowerShell AST check** (when `mo_offline.ps1` changes):
   ```powershell
   $t = $null; $e = $null
   [void][System.Management.Automation.Language.Parser]::ParseFile((Resolve-Path 'mo_offline.ps1').Path, [ref]$t, [ref]$e)
   "mo_offline.ps1 errors: $($e.Count)"
   ```
   Require `0` errors.

4. **PWA manifest & Service Worker precache check** (when `sw.js`, `manifest.json`, or `js/` / `assets/sfx/` files change):
   ```powershell
   $m = Get-Content 'manifest.json' -Raw -Encoding UTF8 | ConvertFrom-Json
   "manifest: $($m.short_name) start=$($m.start_url)"
   $sw = [IO.File]::ReadAllText((Resolve-Path 'sw.js'), [Text.Encoding]::UTF8)
   $urls = [regex]::Matches($sw, "'\./([^']*)'") | ForEach-Object { $_.Groups[1].Value } | Where-Object { $_ -ne '' } | Select-Object -Unique
   $missing = $urls | Where-Object { -not (Test-Path ($_ -replace '/', '\') -PathType Leaf) }
   "sw.js urls=$($urls.Count) missing=$($missing.Count)"
   ```
   Require `missing=0` and HTTP `200` on `http://localhost:8080/<url>` for every entry.

5. **Script tag HTTP 200 check** (when `index.html` or server changes):
   ```powershell
   $html = [IO.File]::ReadAllText((Resolve-Path 'index.html'), [Text.Encoding]::UTF8)
   $srcs = [regex]::Matches($html, '<script[^>]+src="([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
   foreach ($s in $srcs) {
     $r = Invoke-WebRequest -Uri ("http://localhost:8080/" + $s.TrimStart('/')) -UseBasicParsing -TimeoutSec 3
     if ($r.StatusCode -ne 200) { "BAD $s -> $($r.StatusCode)" }
   }
   "Checked $($srcs.Count) script tags"
   ```
