# JiuJitsuJotter

Sistema completo para controle de frequência e graduação em artes marciais.

## Estrutura do Projeto

```
JiuJitsuJotter/
├── mobile/              # Aplicativo React Native
│   ├── src/
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── screens/      # Telas do app
│   │   ├── services/     # Serviços (API, sync, etc.)
│   │   ├── database/     # SQLite local
│   │   ├── navigation/   # Navegação
│   │   ├── theme/        # Tema e cores
│   │   └── utils/        # Utilitários
│   ├── android/          # Configuração Android
│   ├── ios/              # Configuração iOS
│   └── package.json
│
├── web/                  # Dashboard Web React
│   ├── src/
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── pages/        # Páginas do dashboard
│   │   ├── services/     # Serviços API
│   │   ├── theme/        # Tema e cores
│   │   └── utils/        # Utilitários
│   └── package.json
│
├── backend/              # API Node.js + Express
│   ├── src/
│   │   ├── controllers/  # Controladores das rotas
│   │   ├── models/       # Modelos do banco
│   │   ├── routes/       # Definição das rotas
│   │   ├── middleware/   # Middlewares (auth, validation)
│   │   ├── services/     # Lógica de negócio
│   │   ├── database/     # Configuração MySQL
│   │   └── utils/        # Utilitários
│   ├── migrations/       # Migrações do banco
│   └── package.json
│
├── shared/               # Código compartilhado
│   ├── types/            # Tipos TypeScript
│   ├── constants/        # Constantes compartilhadas
│   └── utils/            # Utilitários compartilhados
│
└── docs/                 # Documentação
    ├── api/              # Documentação da API
    ├── mobile/           # Documentação do mobile
    └── web/              # Documentação do web
```

## Tecnologias

### Mobile (React Native)
- **Framework**: React Native 0.72+
- **Navegação**: React Navigation 6
- **UI**: React Native Paper + componentes customizados
- **Banco Local**: SQLite com react-native-sqlite-storage
- **Sincronização**: Serviço customizado offline-first
- **Estado**: Context API + useReducer

### Web (React)
- **Framework**: React 18 + TypeScript
- **UI**: Material-UI + componentes customizados
- **Roteamento**: React Router 6
- **Estado**: Redux Toolkit
- **Charts**: Chart.js ou Recharts

### Backend (Node.js)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Banco**: MySQL 8.0
- **ORM**: Sequelize ou TypeORM
- **Autenticação**: JWT + Refresh Tokens
- **Validação**: Joi ou Yup
- **Documentação**: Swagger/OpenAPI

## Paleta de Cores (Baseada na Logo)

```javascript
const theme = {
  colors: {
    primary: '#FF6B35',      // Laranja - botões principais
    secondary: '#FFD23F',    // Amarelo - elementos secundários
    background: '#000000',   // Preto - fundo principal
    surface: '#1A1A1A',      // Cinza escuro - cards
    text: '#FFFFFF',         // Branco - texto principal
    textSecondary: '#CCCCCC', // Cinza claro - texto secundário
    accent: '#4A90E2',       // Azul - links, informações
    warning: '#FFD23F',      // Amarelo - alertas
    error: '#FF4444',        // Vermelho - erros
    success: '#4CAF50',      // Verde - sucesso
  }
}
```

## Estratégia de Sincronização

### Offline-First com Versionamento
- **SQLite Local**: Todos os dados necessários para operação offline
- **Delta Sync**: Apenas mudanças são sincronizadas
- **Versionamento**: Cada registro tem version para resolução de conflitos
- **Auditoria**: Log completo de todas as operações
- **Resolução de Conflitos**: "Last Write Wins" com lógica de negócio específica

### Fluxo de Sincronização
1. **Detecção de Internet**: App monitora conectividade
2. **Upload**: Envia mudanças locais pendentes
3. **Download**: Baixa mudanças do servidor
4. **Resolução**: Aplica mudanças e resolve conflitos
5. **Confirmação**: Atualiza status de sincronização

## Próximos Passos

1. **Setup inicial** de cada pasta
2. **Configuração** do banco de dados
3. **Implementação** da sincronização
4. **Desenvolvimento** do MVP mobile
5. **Desenvolvimento** do dashboard web
6. **Testes** e validação
