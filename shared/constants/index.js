// Constantes compartilhadas entre Mobile, Web e Backend

export const APP_CONFIG = {
  NAME: 'JiuJitsuJotter',
  VERSION: '0.0.1',
  DESCRIPTION: 'Sistema para controle de frequência e graduação em artes marciais',
  
  // URLs da API
  API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000/api',
  
  // Configurações de sincronização
  SYNC_INTERVAL: 30000, // 30 segundos
  SYNC_RETRY_ATTEMPTS: 3,
  SYNC_BATCH_SIZE: 50,
  
  // Configurações de cache
  CACHE_DURATION: 24 * 60 * 60 * 1000, // 24 horas em ms
  
  // Limites por plano
  PLAN_LIMITS: {
    basico: {
      max_turmas: 2,
      max_alunos_por_turma: 20,
      recursos: ['chamada_basica', 'relatorios_simples']
    },
    pro: {
      max_turmas: 10,
      max_alunos_por_turma: 50,
      recursos: ['chamada_avancada', 'relatorios_completos', 'exportacao_pdf']
    },
    premium: {
      max_turmas: -1, // ilimitado
      max_alunos_por_turma: -1, // ilimitado
      recursos: ['todos_recursos', 'ia_assistant', 'relatorios_customizados']
    }
  }
};

export const SYNC_STATUS = {
  PENDING: 'pending',
  SYNCING: 'syncing',
  SYNCED: 'synced',
  ERROR: 'error',
  CONFLICT: 'conflict'
};

export const OPERATION_TYPES = {
  INSERT: 'INSERT',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE'
};

export const AULA_STATUS = {
  PLANEJADA: 'planejada',
  EM_ANDAMENTO: 'em_andamento',
  FINALIZADA: 'finalizada'
};

export const PROFESSOR_ROLES = {
  ADMIN: 'admin',
  PROFESSOR: 'professor',
  ALUNO: 'aluno',
  FUNCIONARIO: 'funcionario'
};

export const GRADUACAO_CONFIG = {
  TEMPO_MINIMO_MESES: 6,
  PERCENTUAL_MINIMO_PRESENCA: 80,
  OBSERVACOES_OBRIGATORIAS: false
};

export const BELT_COLORS = {
  WHITE: '#FFFFFF',
  BLUE: '#4A90E2',
  PURPLE: '#8E44AD',
  BROWN: '#8B4513',
  BLACK: '#000000'
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erro de conexão. Verifique sua internet.',
  SYNC_ERROR: 'Erro na sincronização. Tente novamente.',
  AUTH_ERROR: 'Erro de autenticação. Faça login novamente.',
  VALIDATION_ERROR: 'Dados inválidos. Verifique as informações.',
  SERVER_ERROR: 'Erro interno do servidor. Tente mais tarde.',
  OFFLINE_MODE: 'Modo offline ativo. Dados serão sincronizados quando houver internet.'
};

export const SUCCESS_MESSAGES = {
  SYNC_SUCCESS: 'Sincronização concluída com sucesso!',
  DATA_SAVED: 'Dados salvos com sucesso!',
  LOGIN_SUCCESS: 'Login realizado com sucesso!',
  LOGOUT_SUCCESS: 'Logout realizado com sucesso!'
};

export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  NOME_MIN_LENGTH: 2,
  NOME_MAX_LENGTH: 100,
  OBSERVACOES_MAX_LENGTH: 500
};

export const DATE_FORMATS = {
  DISPLAY: 'DD/MM/YYYY',
  API: 'YYYY-MM-DD',
  DATETIME_DISPLAY: 'DD/MM/YYYY HH:mm',
  DATETIME_API: 'YYYY-MM-DD HH:mm:ss'
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  PROFESSOR_DATA: 'professor_data',
  LAST_SYNC_TIME: 'last_sync_time',
  OFFLINE_DATA: 'offline_data',
  SYNC_QUEUE: 'sync_queue'
};
