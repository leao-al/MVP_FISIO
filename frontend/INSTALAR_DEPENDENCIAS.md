# Instalar Dependências do Frontend

## Problema
As dependências `chart.js` e `ng2-charts` não estão instaladas no `node_modules`, causando erros de compilação.

## Solução

### 1. Pare o servidor Angular (Ctrl+C)

### 2. Navegue até a pasta frontend e instale as dependências:

```powershell
cd "C:\Users\Leão\OneDrive\Área de Trabalho\MVP_DUDU\frontend"
npm install
```

Ou se preferir, instale apenas as dependências dos gráficos:

```powershell
cd "C:\Users\Leão\OneDrive\Área de Trabalho\MVP_DUDU\frontend"
npm install chart.js@^4.4.0 ng2-charts@^5.0.0
```

### 3. Limpe o cache do Angular (opcional):

```powershell
npm run ng cache clean
```

### 4. Reinicie o servidor:

```powershell
npm start
```

## Verificação

Após instalar, verifique se as pastas existem:

```powershell
Test-Path "node_modules\chart.js"
Test-Path "node_modules\ng2-charts"
```

Ambas devem retornar `True`.

