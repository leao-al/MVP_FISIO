# Como Corrigir Erros de ng2-charts

## Problema
O Angular não está encontrando os módulos `ng2-charts` e `chart.js` mesmo após a instalação.

## Solução

### 1. Pare o servidor Angular (Ctrl+C)

### 2. Limpe o cache e reinstale as dependências:

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### 3. Limpe o cache do Angular:

```bash
npm run ng cache clean
```

### 4. Reinicie o servidor:

```bash
npm start
```

## Alternativa (Windows PowerShell)

Se o comando `rm -rf` não funcionar no PowerShell:

```powershell
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
npm run ng cache clean
npm start
```

## Verificação

Após reiniciar, os erros devem desaparecer. Se persistirem, verifique:

1. Se `chart.js` e `ng2-charts` estão no `package.json`
2. Se estão instalados em `node_modules`
3. Se o TypeScript está configurado corretamente

