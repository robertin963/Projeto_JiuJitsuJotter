// Tipos compartilhados entre Mobile, Web e Backend

export interface Professor {
  id: string;
  nome: string;
  email: string;
  plano: 'basico' | 'pro' | 'premium';
  ativo: boolean;
  created_at: string;
  updated_at: string;
  last_sync_at?: string;
}

export interface Turma {
  id: string;
  professor_id: string;
  nome: string;
  local_academia: string;
  horario: string;
  ativo: boolean;
  created_at: string;
  updated_at: string;
  last_sync_at?: string;
}

export interface Aluno {
  id: string;
  turma_id: string;
  nome: string;
  foto?: string;
  aulas_anteriores: number; // Para migração do caderno físico
  ultima_graduacao?: string;
  ativo: boolean;
  created_at: string;
  updated_at: string;
  last_sync_at?: string;
}

export interface Aula {
  id: string;
  turma_id: string;
  data_aula: string;
  conteudo_aula: string;
  status: 'planejada' | 'em_andamento' | 'finalizada';
  created_at: string;
  updated_at: string;
  last_sync_at?: string;
}

export interface Presenca {
  id: string;
  aula_id: string;
  aluno_id: string;
  presente: boolean;
  observacoes_aluno?: string;
  created_at: string;
  updated_at: string;
  last_sync_at?: string;
}

// Tipos para sincronização
export interface SyncChange {
  table_name: string;
  record_id: string;
  operation: 'INSERT' | 'UPDATE' | 'DELETE';
  payload?: any;
  timestamp: string;
  version: number;
}

export interface SyncPayload {
  timestamp: string;
  changes: SyncChange[];
}

export interface SyncResponse {
  success: boolean;
  processed_changes: string[];
  conflicts?: SyncChange[];
  server_changes?: SyncChange[];
}

// Tipos para relatórios
export interface RelatorioAluno {
  aluno: Aluno;
  periodo: {
    inicio: string;
    fim: string;
  };
  total_aulas: number;
  presencas: number;
  faltas: number;
  percentual_presenca: number;
  elegivel_graduacao: boolean;
}

export interface RelatorioTurma {
  turma: Turma;
  periodo: {
    inicio: string;
    fim: string;
  };
  alunos_elegiveis: RelatorioAluno[];
  total_alunos: number;
}

// Tipos para autenticação
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refresh_token: string;
  professor: Professor;
  expires_in: number;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

// Tipos para configurações
export interface ConfiguracaoGraduacao {
  professor_id: string;
  tempo_minimo_meses: number;
  percentual_minimo_presenca: number;
  observacoes_obrigatorias: boolean;
}

// Tipos para planos
export interface Plano {
  id: string;
  nome: string;
  limite_turmas: number;
  limite_alunos_por_turma: number;
  recursos: string[];
  preco_mensal: number;
}

// Tipos para notificações
export interface Notificacao {
  id: string;
  professor_id: string;
  tipo: 'graduacao' | 'sincronizacao' | 'sistema';
  titulo: string;
  mensagem: string;
  lida: boolean;
  created_at: string;
}
