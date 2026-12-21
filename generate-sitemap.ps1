$ErrorActionPreference = 'Stop'
$siteOrigin = 'https://roshnex.com.np'
$pages = @()
$seen = @()
foreach ($file in Get-ChildItem -LiteralPath $PSScriptRoot -Recurse -File -Filter '*.html') {
  $html = Get-Content -LiteralPath $file.FullName -Raw
  if ($html -match '<meta\s+name="robots"\s+content="[^"]*noindex') { continue }
  $canonical = [regex]::Match($html, '<link\s+rel="canonical"\s+href="([^"]+)"', 'IgnoreCase')
  if (-not $canonical.Success) { continue }
  $url = [System.Net.WebUtility]::HtmlDecode($canonical.Groups[1].Value)
  if (-not $url.StartsWith($siteOrigin, [System.StringComparison]::OrdinalIgnoreCase)) { continue }
  if ($seen -contains $url) { continue }
  $seen += $url
  $pages += [pscustomobject]@{ Url = $url; Modified = $file.LastWriteTimeUtc.ToString('yyyy-MM-dd') }
}

$pages = @($pages | Sort-Object @{ Expression = { if ($_.Url -eq "$siteOrigin/") { '0' } else { $_.Url } } })
$xml = @('<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
foreach ($page in $pages) {
  $safeUrl = [System.Security.SecurityElement]::Escape($page.Url)
  $xml += "  <url><loc>$safeUrl</loc><lastmod>$($page.Modified)</lastmod></url>"
}
$xml += '</urlset>'
Set-Content -LiteralPath (Join-Path $PSScriptRoot 'sitemap.xml') -Value $xml -Encoding utf8
Write-Output "Generated sitemap.xml with $($pages.Count) canonical URLs."
