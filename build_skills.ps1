Write-Host "====== BO BIEN DICH TU DONG KY NANG AGENT 6.0 (POWERSHELL) ======" -ForegroundColor Cyan
$rootDir = $PSScriptRoot
if ([string]::IsNullOrEmpty($rootDir)) {
    $rootDir = Get-Location
}
$totalCompiled = 0

# 1. Biên dịch các File System Instruction ở thư mục gốc
$sysInstructions = @(
    @{ md = "System_Instruction.md"; js = "System_Instruction.js"; name = "System Instruction (Agent 6.0)" },
    @{ md = "CEO_6.0_System_Instruction.md"; js = "CEO_6.0_System_Instruction.js"; name = "CEO 6.0 System Instruction" }
)

foreach ($sys in $sysInstructions) {
    $sysMd = Join-Path $rootDir $sys.md
    $sysJs = Join-Path $rootDir $sys.js
    if (Test-Path $sysMd) {
        Write-Host "-> Dang bien dich $($sys.name)..."
        $content = [System.IO.File]::ReadAllText($sysMd, [System.Text.Encoding]::UTF8)
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($content)
        $base64 = [Convert]::ToBase64String($bytes)
        $jsContent = "export const content = `"$base64`";`n"
        [System.IO.File]::WriteAllText($sysJs, $jsContent, [System.Text.Encoding]::UTF8)
        Write-Host "   [OK] Bien dich thanh cong: $($sys.md) -> $($sys.js)" -ForegroundColor Green
        $totalCompiled++
    } else {
        Write-Host "   [WARN] Khong tim thay file $($sys.md) o thu muc goc." -ForegroundColor Yellow
    }
}

Write-Host "`n-> Dang tim kiem cac thu muc Ky nang (Skill *)..."
$folders = Get-ChildItem -Path $rootDir -Directory -Filter "Skill*"
foreach ($folder in $folders) {
    Write-Host "`n[Dir] Thu muc ky nang phat hien: `"$($folder.Name)`"" -ForegroundColor Magenta
    $mdFiles = Get-ChildItem -Path $folder.FullName -Filter "*.md"
    $skillCompiledCount = 0
    foreach ($mdFile in $mdFiles) {
        $jsName = $mdFile.BaseName + ".js"
        $jsPath = Join-Path $folder.FullName $jsName
        
        $content = [System.IO.File]::ReadAllText($mdFile.FullName, [System.Text.Encoding]::UTF8)
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($content)
        $base64 = [Convert]::ToBase64String($bytes)
        $jsContent = "export const content = `"$base64`";`n"
        [System.IO.File]::WriteAllText($jsPath, $jsContent, [System.Text.Encoding]::UTF8)
        
        Write-Host "   [OK] Bien dich thanh cong: $($mdFile.Name) -> $jsName" -ForegroundColor Green
        $skillCompiledCount++
        $totalCompiled++
    }
    if ($skillCompiledCount -eq 0) {
        Write-Host "   [INFO] Khong tim thay file .md nao trong thu muc `"$($folder.Name)`"" -ForegroundColor Gray
    }
}

Write-Host "`n=================================================="
Write-Host "HOAN THANH: Da bien dich tong cong $totalCompiled tep." -ForegroundColor Green
Write-Host "=================================================="
