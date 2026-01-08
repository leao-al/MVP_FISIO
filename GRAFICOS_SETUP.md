# Setup de Gráficos Circulares - Instruções

## 📦 Instalação das Dependências

### Frontend (Angular)

Após criar os arquivos, execute no diretório `frontend`:

```bash
cd frontend
npm install chart.js@^4.4.0 ng2-charts@^5.0.0
```

## 🚀 Como Testar

### 1. Iniciar o Backend

```bash
cd backend
npm run start:dev
```

O endpoint estará disponível em: `http://localhost:3000/api/mock-data`

### 2. Iniciar o Frontend

```bash
cd frontend
npm start
```

### 3. Acessar a Landing Page

Abra `http://localhost:4200` e role até a seção "Estatísticas da Clínica"

## 📊 Endpoint Criado

**GET** `/api/mock-data`

**Resposta:**
```json
{
  "treatmentsDistribution": [
    { "name": "Fisioterapia Ortopédica", "value": 40 },
    { "name": "Fisioterapia Neurológica", "value": 25 },
    { "name": "Fisioterapia Respiratória", "value": 20 },
    { "name": "Pilates Terapêutico", "value": 15 }
  ],
  "patientsByCategory": [
    { "name": "Adultos", "value": 50 },
    { "name": "Idosos", "value": 30 },
    { "name": "Crianças", "value": 20 }
  ],
  "sessionsCompleted": [
    { "name": "Concluídas", "value": 70 },
    { "name": "Em Andamento", "value": 20 },
    { "name": "Canceladas", "value": 10 }
  ]
}
```

## 🎨 Gráficos Implementados

1. **Distribuição de Tratamentos** - Mostra a porcentagem de cada tipo de tratamento
2. **Pacientes por Categoria** - Mostra a distribuição de pacientes por faixa etária
3. **Sessões Concluídas** - Mostra o status das sessões (concluídas, em andamento, canceladas)

## ✨ Funcionalidades

- ✅ Gráficos circulares responsivos
- ✅ Tooltips com valores percentuais
- ✅ Cores distintas para cada categoria
- ✅ Loading spinner durante carregamento
- ✅ Layout responsivo (mobile-first)
- ✅ Integrado na landing page

## 🔧 Estrutura Criada

### Backend
- `backend/src/mock-data/mock-data.module.ts` - Módulo NestJS
- `backend/src/mock-data/mock-data.controller.ts` - Controller com endpoint
- `backend/src/mock-data/mock-data.service.ts` - Service com dados mock

### Frontend
- `frontend/src/app/core/services/mock-data.service.ts` - Service para consumir API
- `frontend/src/app/shared/components/statistics/statistics.component.ts` - Componente com gráficos

## 📝 Notas

- Os dados são mock (não vêm de banco de dados)
- Os valores sempre somam 100% em cada gráfico
- As cores seguem o tema verde da clínica
- O componente está integrado na landing page entre "Diferenciais" e "Contato"

