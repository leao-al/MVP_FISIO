# Script para instalar dependências do frontend
$frontendPath = Join-Path $PSScriptRoot "frontend"

Write-Host "Instalando dependências do frontend..." -ForegroundColor Green
Write-Host "Caminho: $frontendPath" -ForegroundColor Yellow

if (Test-Path $frontendPath) {
    Push-Location $frontendPath
    npm install
    Pop-Location
    Write-Host "Dependências instaladas com sucesso!" -ForegroundColor Green
    Write-Host "Agora reinicie o servidor Angular (npm start)" -ForegroundColor Yellow
} else {
    Write-Host "Erro: Pasta frontend não encontrada em $frontendPath" -ForegroundColor Red
}

