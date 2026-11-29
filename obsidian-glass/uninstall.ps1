# Antigravity 黑曜液态玻璃全界面美化插件 — 独立一键卸载脚本（不影响流体挡位插件与汉化包）

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PatchScript = Join-Path $ScriptDir "patch-asar.mjs"

$CandidateRoots = @(
    "$env:LOCALAPPDATA\Programs\antigravity",
    "$env:LOCALAPPDATA\Programs\Antigravity",
    "$env:ProgramFiles\Antigravity",
    "${env:ProgramFiles(x86)}\Antigravity"
)

foreach ($Root in $CandidateRoots) {
    $Asar = Join-Path $Root "resources\app.asar"
    if (Test-Path $Asar) {
        & node $PatchScript uninstall $Asar
    }
    if (Test-Path $Root) {
        $Htmls = Get-ChildItem -Path $Root -Filter "workbench*.html" -Recurse -ErrorAction SilentlyContinue
        foreach ($HtmlFile in $Htmls) {
            $Content = Get-Content $HtmlFile.FullName -Raw -Encoding UTF8
            if ($Content -match "antigravity-obsidian-glass\.js") {
                $Content = $Content -replace '\s*<script src="antigravity-obsidian-glass\.js"></script>\r?\n?', "`r`n"
                Set-Content -Path $HtmlFile.FullName -Value $Content -Encoding UTF8
                $InjectedJs = Join-Path $HtmlFile.DirectoryName "antigravity-obsidian-glass.js"
                if (Test-Path $InjectedJs) { Remove-Item $InjectedJs -Force }
                Write-Host "[已卸载] $($HtmlFile.FullName)" -ForegroundColor Green
            }
        }
    }
}

Write-Host "黑曜液态玻璃插件已独立卸载（流体挡位插件与汉化包完好保留），重启 Antigravity 生效。" -ForegroundColor Cyan
