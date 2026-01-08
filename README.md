# MVP Clínica - Landing Page

Projeto de landing page para clínica de fisioterapia com Angular 17 e NestJS.

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

## 🚀 Como iniciar o projeto

### 1️⃣ Instalar dependências

Primeiro, instale as dependências do backend e frontend:

```bash
# Instalar dependências do backend
cd backend
npm install

# Instalar dependências do frontend
cd ../frontend
npm install
```

### 2️⃣ Iniciar o Backend (NestJS)

Abra um terminal e execute:

```bash
cd backend
npm run start:dev
```

O backend estará rodando em: **http://localhost:3000**

Você pode testar o health check em: **http://localhost:3000/health**

### 3️⃣ Iniciar o Frontend (Angular)

Abra outro terminal e execute:

```bash
cd frontend
npm start
```

O frontend estará rodando em: **http://localhost:4200**

## 📝 Comandos úteis

### Backend
- `npm run start:dev` - Inicia em modo desenvolvimento (com hot reload)
- `npm run start` - Inicia em modo produção
- `npm run build` - Compila o projeto

### Frontend
- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Compila o projeto para produção

## 🧪 Testes manuais

1. ✅ Frontend roda localmente em `http://localhost:4200`
2. ✅ Backend responde em `http://localhost:3000/health`
3. ✅ Landing page carrega corretamente
4. ✅ Botão WhatsApp funciona
5. ✅ Layout responsivo (teste redimensionando a janela)

## 📁 Estrutura do projeto

```
MVP_DUDU/
├── backend/          # NestJS API
│   └── src/
│       ├── health/   # Módulo health check
│       └── main.ts
└── frontend/         # Angular 17
    └── src/
        ├── app/
        │   ├── layout/    # Header e Footer
        │   ├── pages/      # Páginas
        │   └── shared/     # Componentes compartilhados
        └── assets/         # Imagens e arquivos estáticos
```

