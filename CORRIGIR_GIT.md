# Como Corrigir o Repositório Git

O repositório Git foi inicializado no lugar errado (dentro da pasta `frontend`). Para corrigir e adicionar as pastas `backend` e `frontend` no GitHub, siga estes passos:

## Passo a Passo

### 1. Abra o PowerShell ou Git Bash na raiz do projeto

Navegue até: `C:\Users\Leão\OneDrive\Área de Trabalho\MVP_DUDU`

### 2. Remova o repositório Git do lugar errado (se existir)

```powershell
Remove-Item -Recurse -Force "C:\Users\Leão\frontend\.git" -ErrorAction SilentlyContinue
```

### 3. Inicialize o Git na raiz do projeto

```powershell
git init
```

### 4. Configure o remote

```powershell
git remote add origin https://github.com/leao-al/MVP_FISIO.git
```

### 5. Adicione os arquivos (ignorando node_modules)

```powershell
git add backend frontend README.md .gitignore GRAFICOS_SETUP.md
```

### 6. Faça o commit

```powershell
git commit -m "feat: add backend and frontend folders structure"
```

### 7. Force push para substituir o conteúdo anterior

```powershell
git branch -M main
git push -u origin main --force
```

## Estrutura Esperada no GitHub

Após executar os comandos, o repositório deve ter:

```
MVP_FISIO/
├── backend/
│   ├── src/
│   ├── package.json
│   └── ...
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
├── README.md
├── .gitignore
└── GRAFICOS_SETUP.md
```

## Nota

O `node_modules` não será commitado porque está no `.gitignore`.

