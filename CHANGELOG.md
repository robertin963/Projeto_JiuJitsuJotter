# CHANGELOG - JiuJitsuJotter

## [0.2.21] - 2025-01-27

### Adicionado
- **Filtro de Aulas por Chamada** - Mostra apenas aulas sem chamada por padrão
- **Botão de Filtro Inteligente** - Alterna entre "Sem Chamada" e "Todas"
- **Verificação de Presenças** - Sistema verifica se aula tem chamada feita
- **Interface Adaptativa** - Mensagens diferentes baseadas no filtro ativo

### Melhorias na UX
- **Foco nas Aulas Pendentes** - Por padrão mostra apenas aulas sem chamada
- **Filtro Visual** - Botão destacado mostra filtro ativo
- **Contador Inteligente** - Mostra quantas aulas sem chamada vs total
- **Mensagens Contextuais** - Texto diferente quando não há aulas sem chamada

### Funcionalidades
- **aulaTemPresencas()** - Verifica se aula tem presenças cadastradas
- **aplicarFiltro()** - Filtra aulas baseado no estado do filtro
- **alternarFiltro()** - Alterna entre filtros disponíveis
- **PresencaService** - Integração para verificar presenças

### Detalhes Técnicos
- **AulasScreen** - Agora usa filtro por padrão
- **aulasFiltradas** - Estado separado para aulas filtradas
- **filtroAtivo** - Controla qual filtro está ativo
- **useEffect** - Recarrega filtro quando estado muda

## [0.2.20] - 2025-01-27

### Adicionado
- **Horário Padrão da Turma** - Aulas agora usam automaticamente o horário da turma selecionada
- **Indicação Visual** - Banner informativo mostra o horário padrão da turma
- **Flexibilidade Total** - Professor pode alterar horário para aulas especiais
- **Conversão Inteligente** - Sistema converte horário da turma (string) para Date automaticamente

### Melhorias na UX
- **Padrão Inteligente** - Horário da turma é usado como padrão nas aulas
- **Indicação Clara** - Banner azul mostra "Horário padrão da turma: 09:00"
- **Texto Explicativo** - "Você pode alterar para aulas especiais"
- **Experiência Fluida** - Professor não precisa redefinir horário toda vez

### Funcionalidades
- **converterHorarioParaDate()** - Converte horário da turma para Date
- **Carregamento Automático** - Horário é definido automaticamente ao carregar turma
- **Validação Robusta** - Fallback para horário atual se conversão falhar
- **Interface Informativa** - Banner com cor primária e borda destacada

### Detalhes Técnicos
- **NovaAulaScreen** - Agora usa horário da turma como padrão
- **carregarTurma()** - Define horário padrão após carregar turma
- **converterHorarioParaDate()** - Nova função para conversão de horário
- **Estilos Visuais** - Banner com cor primária e indicação clara

## [0.2.19] - 2025-01-27

### Corrigido
- **Modal de Cadastro de Turma** - Substituído modal por tela navegável
- **NovaTurmaScreen** - Criada tela dedicada para cadastro de nova turma
- **Navegação Consistente** - Agora segue o padrão de telas navegáveis
- **TurmasScreen Limpo** - Removido código do modal desnecessário

### Adicionado
- **NovaTurmaScreen** - Tela completa para cadastro de turma
- **Scroll Automático** - TimePicker com scroll automático
- **Botão "X" para Teclado** - Fechamento de teclado com overlay
- **Validações Robustas** - Campos obrigatórios e validações

### Melhorias na UX
- **Tela Dedicada** - Experiência mais fluida para cadastro
- **Navegação Padrão** - Botão "Voltar" e navegação consistente
- **TimePicker Inteligente** - Scroll automático e confirmação
- **Interface Limpa** - Sem modais, apenas telas navegáveis

### Detalhes Técnicos
- **TurmasStackNavigator** - Adicionada rota para NovaTurma
- **TurmasScreen** - Removido modal e código relacionado
- **NovaTurmaScreen** - Tela completa com validações
- **Padrão Consistente** - Mesmo padrão de NovaAulaScreen

## [0.2.18] - 2025-01-27

### Adicionado
- **Limpeza Automática de Dados** - Sistema remove automaticamente aulas com dados corrompidos
- **Filtros Robustos** - `getAulasByTurma` agora filtra dados inválidos
- **Logs de Debug Melhorados** - Mais informações para identificar problemas
- **Função de Manutenção** - `limparDadosCorrompidos()` para limpeza manual

### Melhorias de Segurança
- **Validação no Serviço** - Dados são validados antes de serem retornados
- **Filtros Inteligentes** - Remove aulas com `data_aula` inválida automaticamente
- **Logs Detalhados** - Console.warn para dados corrompidos encontrados
- **Inicialização Segura** - Limpeza automática na inicialização do app

### Detalhes Técnicos
- **AulaService.getAulasByTurma** - Agora filtra dados corrompidos
- **AulaService.limparDadosCorrompidos** - Nova função de manutenção
- **App.tsx** - Limpeza automática na inicialização
- **Logs Melhorados** - Mais contexto nos warnings e errors

## [0.2.17] - 2025-01-27

### Corrigido
- **Invalid Date Final** - Resolvido definitivamente erro "Invalid Date" na tela de Chamada
- **formatarDataSegura** - Nova função robusta para formatação de datas
- **Validação Completa** - Todas as funções de data agora são seguras
- **Status Inteligente** - Sistema de status agora trata dados inválidos graciosamente

### Melhorias de Segurança
- **Verificação de Data Válida** - `isNaN(data.getTime())` para detectar datas inválidas
- **Try/Catch Completo** - Todas as operações de data protegidas
- **Fallbacks Inteligentes** - Status específicos para diferentes tipos de erro
- **Logs Detalhados** - Console.error com contexto completo

### Novos Status
- **❓ Sem Data** - Quando data_aula é undefined/null
- **❌ Data Inválida** - Quando data não pode ser parseada
- **❌ Erro** - Quando ocorre erro inesperado
- **📅 Agendada** - Aula futura (funcionando)
- **📋 Planejada** - Aula passada não finalizada (funcionando)

## [0.2.16] - 2025-01-27

### Corrigido
- **TypeError: Cannot read property 'split' of undefined** - Resolvido erro de split em valores undefined
- **formatarData** - Adicionada validação robusta para dados de data inválidos
- **EditarTurmaScreen** - Proteção contra horário undefined no split
- **NovaAulaScreen** - Validação adicional para dataISO

### Melhorias de Segurança
- **Validação de Tipo** - Verifica se dataISO é string antes do split
- **Try/Catch** - Captura erros de formatação de data
- **Logs de Debug** - Console.error para identificar dados problemáticos
- **Fallback Seguro** - Retorna "Data inválida" em caso de erro

### Detalhes Técnicos
- **AulasScreen** - `formatarData()` agora valida entrada antes do split
- **EditarTurmaScreen** - Verifica `turma.horario` antes do split
- **NovaAulaScreen** - Valida `dataISO` após toISOString().split()

## [0.2.15] - 2025-01-27

### Corrigido
- **Campo data_aula** - Corrigido inconsistência entre `data` e `data_aula` na interface Aula
- **Invalid Date** - Resolvido erro "Invalid Date" na tela de Chamada
- **NovaAulaScreen** - Agora salva corretamente como `data_aula`
- **AulasScreen** - Agora acessa corretamente `data_aula` em vez de `data`

### Detalhes Técnicos
- **Interface Aula** - Campo correto é `data_aula: string`
- **NovaAulaScreen** - `createAula` agora usa `data_aula: dataISO`
- **AulasScreen** - `formatarData(aula.data_aula)` em vez de `aula.data`
- **AttendanceScreen** - Já estava correto usando `data_aula`

## [0.2.14] - 2025-01-27

### Adicionado
- **Chamada Antecipada** - Possibilidade de fazer chamada antes da data/horário da aula
- **Sistema de Status Inteligente** - Status visual das aulas (Agendada, Planejada, Em Andamento, Finalizada)
- **Aviso de Chamada Antecipada** - Alerta quando professor tenta marcar presença antes da aula
- **Confirmação Inteligente** - Professor pode confirmar chamada antecipada ou cancelar
- **Indicadores Visuais** - Cores e ícones diferentes para cada status de aula

### Funcionalidades
- **Verificação Temporal** - Sistema detecta se aula já aconteceu ou não
- **Alertas Contextuais** - Avisos específicos para chamadas antecipadas
- **Status Dinâmico** - Status muda automaticamente baseado na data atual
- **Flexibilidade Total** - Professor tem controle total sobre quando fazer chamada

### Melhorias na UX
- **Aviso Visual** - Banner amarelo indica chamada antecipada
- **Status Colorido** - Cada status tem cor específica para fácil identificação
- **Confirmação Dupla** - Sistema pergunta antes de marcar presença antecipada
- **Informações Completas** - Data, horário e local sempre visíveis

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.13] - 2025-01-27

### Adicionado
- **Scroll Automático para Pickers** - Tela rola automaticamente para mostrar pickers
- **Referência do ScrollView** - Controle programático do scroll
- **Funções de Fechamento Inteligentes** - Scroll de volta ao topo ao fechar
- **Posicionamento Otimizado** - Pickers sempre ficam visíveis

### Corrigido
- **Função fecharTeclado** - Restaurada função que foi removida acidentalmente
- **Erro de Referência** - `Property 'fecharTeclado' doesn't exist` resolvido
- **PresencaService.createPresenca** - Corrigido nome da função para `marcarPresenca`
- **PresencaService.updatePresenca** - Removida função inexistente, usando `marcarPresenca` que já trata ambos os casos

### Funcionalidades
- **Scroll Automático** - `scrollTo()` para mostrar pickers quando abrem
- **Posições Específicas** - DatePicker em 60% da altura, TimePicker em 80%
- **Retorno ao Topo** - Scroll automático para o topo ao fechar pickers
- **Timeout Inteligente** - Delay de 100ms para garantir renderização

### Melhorias na UX
- **Pickers Sempre Visíveis** - Nunca ficam escondidos na parte inferior
- **Scroll Suave** - Transições animadas para melhor experiência
- **Controle Automático** - Usuário não precisa rolar manualmente
- **Experiência Fluida** - Abertura e fechamento com scroll inteligente

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.12] - 2025-01-27

### Corrigido
- **Pickers Não Fecham Mais ao Rolar** - Estados temporários para controlar quando salvar
- **Controle Total do Usuário** - Pickers só fecham quando usuário confirma
- **Estados Temporários** - `tempDataSelecionada` e `tempHoraSelecionada` para preview
- **Botões de Confirmação Funcionais** - "Confirmar" realmente salva os valores

### Funcionalidades
- **Estados Temporários** - Valores são atualizados em tempo real no picker
- **Confirmação Explícita** - Usuário deve clicar "Confirmar" para salvar
- **Cancelamento** - "Cancelar" descarta as mudanças temporárias
- **Preview em Tempo Real** - Usuário vê as mudanças enquanto rola

### Melhorias na UX
- **Controle Total** - Usuário decide quando salvar ou descartar
- **Feedback Visual** - Valores mudam em tempo real no picker
- **Comportamento Intuitivo** - Como outros apps iOS nativos
- **Sem Perda de Dados** - Cancelar não afeta valores já salvos

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.11] - 2025-01-27

### Corrigido
- **Comportamento iOS dos Pickers** - Pickers não fecham mais ao rolar as colunas
- **Fechamento Inteligente** - Só fecha quando usuário confirma (event.type === 'set')
- **Botões de Confirmação iOS** - Botões "Cancelar" e "Confirmar" para iOS
- **Controle de Estado** - Diferentes comportamentos para iOS e Android

### Funcionalidades
- **iOS Otimizado** - Pickers ficam abertos enquanto usuário rola
- **Android Mantido** - Comportamento original do Android preservado
- **Botões de Ação** - "Cancelar" e "Confirmar" apenas no iOS
- **Event Type Detection** - Detecta quando usuário realmente confirma

### Melhorias na UX
- **iOS Nativo** - Comportamento esperado pelos usuários iOS
- **Controle Total** - Usuário decide quando fechar o picker
- **Interface Consistente** - Botões de ação apenas quando necessário
- **Experiência Otimizada** - Cada plataforma com seu comportamento ideal

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.10] - 2025-01-27

### Corrigido
- **DatePicker e TimePicker Simultâneos** - Apenas um picker fica aberto por vez
- **Fechamento Automático** - Pickers fecham automaticamente após seleção
- **Botão "X" nos Pickers** - Botão para fechar manualmente cada picker
- **Controle de Estado** - Funções específicas para abrir cada picker

### Funcionalidades
- **Apenas Um Picker Aberto** - `abrirDatePicker()` fecha o time picker
- **Fechamento Inteligente** - `onDateChange()` e `onTimeChange()` sempre fecham
- **Botão de Fechamento** - "X" em cada picker para fechar manualmente
- **Interface Limpa** - Pickers com header e título claros

### Melhorias na UX
- **Controle Total** - Usuário pode fechar pickers quando quiser
- **Interface Organizada** - Pickers com visual consistente
- **Sem Sobreposição** - Nunca dois pickers abertos ao mesmo tempo
- **Experiência Intuitiva** - Comportamento esperado pelos usuários

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.9] - 2025-01-27

### Corrigido
- **Posicionamento do Botão "X"** - Botão agora fica sempre visível acima do teclado
- **Altura Ajustada** - iOS: 35% da altura, Android: 30% da altura
- **Padding Aumentado** - Mais espaço para garantir visibilidade do botão
- **Z-index Otimizado** - Botão sempre fica na frente do teclado

### Funcionalidades
- **Botão "X" Sempre Visível** - Nunca fica escondido atrás do teclado
- **Posicionamento Dinâmico** - Altura específica para cada plataforma
- **Espaço Extra** - Padding aumentado para acomodar o botão
- **Acessibilidade Garantida** - Usuário sempre consegue fechar o teclado

### Melhorias na UX
- **iPhone Otimizado** - Botão fica em 35% da altura da tela
- **Android Otimizado** - Botão fica em 30% da altura da tela
- **Visibilidade Total** - Botão sempre aparece acima do teclado
- **Experiência Consistente** - Funciona perfeitamente em ambas as plataformas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.8] - 2025-01-27

### Adicionado
- **KeyboardAvoidingView na Nova Aula** - Tela sobe automaticamente quando teclado abre
- **ScrollView Otimizado** - Scroll suave com KeyboardAvoidingView
- **Posicionamento Inteligente do Botão "X"** - Botão fica acima do teclado
- **Padding Dinâmico** - Espaço extra para garantir visibilidade do campo

### Funcionalidades
- **Tela Responsiva** - Ajusta automaticamente quando teclado abre
- **Campo Sempre Visível** - Campo de texto nunca fica coberto pelo teclado
- **Botão "X" Posicionado** - Fica acima do teclado em ambas as plataformas
- **Scroll Automático** - Permite rolar para ver todo o conteúdo

### Melhorias na UX
- **iPhone Otimizado** - `behavior="padding"` para iOS
- **Android Otimizado** - `behavior="height"` para Android
- **Posicionamento Específico** - Botão "X" em posições diferentes por plataforma
- **Experiência Fluida** - Transições suaves quando teclado abre/fecha

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.7] - 2025-01-27

### Corrigido
- **Botão "X" na Tela de Nova Aula** - Botão flutuante para fechar teclado implementado
- **Listeners de Teclado** - Detecção automática quando teclado abre/fecha
- **Overlay Escurecido** - Fundo escurecido quando teclado está aberto
- **Consistência de UX** - Mesmo comportamento em todas as telas com campos de texto

### Funcionalidades
- **Botão "X" Funcional** - Fecha o teclado quando pressionado
- **Overlay Inteligente** - Aparece apenas quando teclado está aberto
- **Posicionamento Centralizado** - Botão sempre visível no centro da tela
- **TextInput Otimizado** - `returnKeyType="none"` para evitar conflitos

### Melhorias na UX
- **iPhone Funcional** - Teclado fecha corretamente na tela de Nova Aula
- **Consistência Total** - Mesmo comportamento em todas as telas
- **Acessibilidade** - Botão grande e fácil de tocar
- **Experiência Padronizada** - UX uniforme em todo o app

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.6] - 2025-01-27

### Corrigido
- **Botão "X" na Tela de Turmas** - Botão flutuante para fechar teclado agora funciona corretamente
- **Posicionamento do Botão** - Botão centralizado e sempre visível quando teclado está aberto
- **Condição de Renderização** - Overlay aparece apenas quando teclado está realmente aberto
- **Consistência de UX** - Mesmo comportamento em todas as telas com modais

### Funcionalidades
- **Botão "X" Funcional** - Fecha o teclado quando pressionado
- **Overlay Inteligente** - Aparece apenas quando necessário
- **Posicionamento Otimizado** - Botão sempre visível no centro da tela
- **Detecção de Teclado** - Listeners corretos para mostrar/ocultar botão

### Melhorias na UX
- **iPhone Funcional** - Teclado fecha corretamente na tela de Turmas
- **Consistência Total** - Mesmo comportamento em todas as telas
- **Acessibilidade** - Botão grande e fácil de tocar
- **Experiência Padronizada** - UX uniforme em todo o app

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.5] - 2025-01-27

### Corrigido
- **SafeArea Específico por Plataforma** - Android usa `['top', 'bottom']`, iOS usa apenas `['top']`
- **iPhone Não Cortado** - iOS mantém comportamento original sem cortes na tela
- **Android Funcional** - Barra de navegação do Android não sobrepõe mais o menu
- **Configuração Inteligente** - Cada plataforma tem sua configuração otimizada

### Funcionalidades
- **SafeArea Condicional** - `Platform.OS === 'android' ? ['top', 'bottom'] : ['top']`
- **iOS Original** - Mantém comportamento nativo do iPhone
- **Android Otimizado** - Resolve problema da barra de navegação
- **TabBar Específica** - Altura e padding diferentes por plataforma

### Melhorias na UX
- **iPhone Perfeito** - Tela não fica mais cortada no iOS
- **Android Funcional** - Menu inferior funciona perfeitamente
- **Plataforma Nativa** - Cada sistema operacional com sua configuração ideal
- **Experiência Otimizada** - App funciona perfeitamente em ambas as plataformas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.4] - 2025-01-27

### Corrigido
- **Problema Android SafeArea** - Barra de navegação do Android sobrepondo menu inferior
- **SafeAreaView Configurado** - `edges={['top', 'bottom']}` para Android e iOS
- **TabBar Android** - Altura e padding ajustados para Android
- **Navegação Android** - Menu inferior agora funciona corretamente no Android

### Funcionalidades
- **SafeArea Completo** - Respeita área segura superior e inferior
- **TabBar Responsiva** - Altura diferente para Android (9%) vs iOS (8%)
- **Padding Android** - Padding inferior maior para Android (2% vs 1%)
- **Compatibilidade Total** - Funciona perfeitamente em Android e iOS

### Melhorias na UX
- **Android Nativo** - Menu inferior não é mais sobreposto pela barra de navegação
- **Navegação Funcional** - Clique em "Alunos" não fecha mais a tela
- **Interface Consistente** - Mesmo comportamento em todas as plataformas
- **Experiência Otimizada** - App funciona perfeitamente no Android

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.3] - 2025-01-27

### Adicionado
- **Localização Português Brasil** - DatePicker e TimePicker em português
- **Configuração Global** - LocaleConfig configurado no App.tsx
- **Dependência react-native-calendars** - Para configuração de localização
- **Interface Localizada** - Meses, dias e textos em português brasileiro

### Funcionalidades
- **DatePicker em Português** - Meses e dias em português do Brasil
- **TimePicker Localizado** - Interface de horário em português
- **Configuração Global** - Toda a aplicação usa português brasileiro
- **Textos Nativos** - "Hoje", "Janeiro", "Fevereiro", etc. em português

### Melhorias na UX
- **Interface Familiar** - Usuários brasileiros se sentem mais confortáveis
- **Localização Completa** - Todos os componentes de data em português
- **Experiência Nativa** - Interface como outros apps brasileiros
- **Consistência Cultural** - Textos e formatos familiares

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.2] - 2025-01-27

### Adicionado
- **Tela de Nova Aula** - Substituição completa do Alert.prompt por tela navegável
- **DatePicker Integrado** - Seleção de data com componente nativo do React Native
- **TimePicker Integrado** - Seleção de horário com componente nativo do React Native
- **Navegação Stack** - AulasStackNavigator para fluxo de telas de aulas
- **Interface Intuitiva** - Campos de data e hora com visual nativo
- **Validação de Dados** - Campos obrigatórios e validação de entrada
- **Auto-refresh** - Lista de aulas recarrega automaticamente após criação

### Funcionalidades
- **Tela Dedicada** - NovaAulaScreen com interface completa
- **DatePicker Nativo** - Componente @react-native-community/datetimepicker
- **TimePicker Nativo** - Seleção de horário com interface nativa
- **Navegação Nativa** - Botão "← Voltar" para retornar à lista
- **Informações da Turma** - Mostra dados da turma selecionada
- **Combinação Data+Hora** - Cria aula com data e horário específicos
- **Feedback Visual** - Mensagens de sucesso/erro com navegação

### Melhorias na UX
- **Sem Modais** - Seguindo padrão estabelecido de telas navegáveis
- **Interface Nativa** - DatePicker e TimePicker com visual do sistema
- **Teclado Funcional** - Sem problemas de sobreposição do teclado
- **Navegação Fluida** - Transições suaves entre telas
- **Validação Intuitiva** - Campos obrigatórios claramente marcados
- **Experiência Consistente** - Mesmo padrão das outras telas do app

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.1] - 2025-01-27

### Corrigido
- **Erro de Importação** - Corrigido import `database-async` que não existia
- **Imports Incorretos** - Todas as telas (`AulasScreen`, `TurmasScreen`, `StudentsScreen`, `ConfiguracaoGraduacaoScreen`, `AttendanceScreen`) agora importam corretamente
- **App.tsx** - Import da função `initDatabase` corrigido para arquivo correto
- **Estrutura de Arquivos** - Imports padronizados em todo o projeto
- **Funções AsyncStorage** - Adicionadas funções `getData`, `saveData`, `generateId` e `STORAGE_KEYS` para configurações

### Arquitetura Atualizada
- **AsyncStorage Complete** - Migrado de SQLite para AsyncStorage para máxima compatibilidade
- **Zero Dependências SQLite** - Remove problemas de compatibilidade com Expo Go
- **Performance Melhorada** - Operações assíncronas otimizadas
- **Stable Storage** - Sistema de armazenamento confiável e funcional

### Melhorias
- **Código Funcional** - App não quebra mais ao iniciar
- **Sem Erros de Importação** - Todas as dependências resolvidas corretamente
- **Estrutura Consistente** - Imports padronizados em todo o projeto
- **100% AsyncStorage** - Sistema de dados completamente baseado em AsyncStorage

### Melhorias na UX
- **Tela Separada para Edição** - Sem mais modais! Editar turma agora vai para uma tela normal
- **Navigation Stack** - Sistema de navegação com Stack Navigator para fluxos naturais
- **EditarTurmaScreen** - Nova tela dedicada para edição com header e botões
- **Navegação Nativa** - Botão "←" volta para lista, sem sobreposições
- **Picker de Horário Perfeito** - Click no campo ⏰ abre picker, permite ajustar hora/minuto, só confirma quando clica "✅ Confirmar"
- **Sistema de Update Funcionando** - Edição de turmas agora salva corretamente no AsyncStorage
- **Auto-refresh** - Lista de turmas recarrega automaticamente após edição
- **Teclado Funcional** - Botão ✕ para fechar teclado na tela de edição
- **Tela de Alunos da Turma** - Modal substituído por tela separada com navegação nativa
- **UX Consistente** - Todas as funcionalidades agora usam telas separadas em vez de modais
- **UX Padrão Mobile** - Comportamento esperado de apps iOS/Android

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.2.0] - 2025-01-27

### Adicionado
- **Sistema de Graus** - Faixa + grau atual (ex: Azul 3º grau)
- **Seleção de Grau** - Botões para escolher grau atual
- **Graus por Faixa** - 4 graus para coloridas, 7 para preta
- **Alunos Transferidos** - Suporte para alunos de outras academias
- **Interface Intuitiva** - Seleção visual de faixa e grau
- **Dados Realistas** - Alunos com diferentes graus

### Funcionalidades
- **Cadastro Completo** - Nome, foto, faixa, grau, aulas anteriores
- **Seleção Visual** - Botões coloridos para faixa e grau
- **Lógica de Graus** - Preta tem 7 graus, outras têm 4
- **Continuidade** - Aluno continua de onde parou
- **Interface Amigável** - Fácil de usar e entender

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Próximo grau/faixa

## [0.1.30] - 2025-01-27

### Corrigido
- **Erro formatarData** - Função não estava definida
- **Ordem das Funções** - formatarData agora está antes das funções que a usam
- **ReferenceError** - Propriedade 'formatarData' não existe

### Melhorias
- **Código Organizado** - Funções na ordem correta
- **Sem Erros** - App não quebra mais
- **Funcionalidade Completa** - Editar/excluir aulas funcionando

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.29] - 2025-01-27

### Adicionado
- **Editar Aula** - Botão ✏️ agora funciona
- **Excluir Aula** - Botão 🗑️ agora funciona
- **Confirmação de Exclusão** - Alert de confirmação antes de excluir
- **Edição de Plano** - Prompt para editar conteúdo da aula

### Funcionalidades
- **Editar Plano de Aula** - Altera o conteúdo da aula
- **Excluir Aula** - Remove aula com confirmação
- **Validação** - Não permite plano vazio
- **Feedback** - Mensagens de sucesso/erro

### Melhorias
- **CRUD Completo** - Create, Read, Update, Delete para aulas
- **UX Consistente** - Mesmo padrão das outras telas
- **Validação de Dados** - Impede dados inválidos
- **Interface Funcional** - Botões agora têm ação

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.28] - 2025-01-27

### Removido
- **"Aulas Anteriores" do Card** - Informação removida da lista de alunos
- **Dados Redundantes** - Não mostra mais aulas anteriores no card

### Melhorias
- **Card Mais Limpo** - Mostra apenas faixa e grau atual
- **Informação Relevante** - Foco nas informações importantes
- **UX Simplificada** - Interface mais limpa e direta

### Funcionalidades
- **Apenas Faixa/Grau** - Card mostra só informações essenciais
- **Presenças Históricas** - Aulas anteriores já convertidas em presenças
- **Interface Limpa** - Sem informações desnecessárias

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.27] - 2025-01-27

### Adicionado
- **Overlay Escurecido** - Fundo escurecido quando teclado abre
- **Botão Flutuante Centralizado** - Botão "X" no centro da tela
- **Toque Fora para Fechar** - Clique no overlay fecha teclado
- **UX Mais Elegante** - Solução visual mais limpa

### Funcionalidades
- **Overlay Semi-transparente** - `rgba(0, 0, 0, 0.5)` para destacar
- **Botão Centralizado** - 60x60 pixels no centro da tela
- **Sombra Melhorada** - Elevação 8 com sombra mais pronunciada
- **Fechamento Intuitivo** - Toque em qualquer lugar do overlay

### Melhorias
- **Visual Mais Limpo** - Sem botões flutuantes nas bordas
- **Acessibilidade** - Botão sempre visível e centralizado
- **Comportamento Consistente** - Mesmo padrão em todas as telas
- **UX Profissional** - Interface mais polida

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.26] - 2025-01-27

### Adicionado
- **Botão "X" Mais Alto** - `bottom: 50%` para ficar sempre visível
- **Visibilidade Garantida** - Botão não fica mais atrás do teclado
- **Posicionamento Otimizado** - Sempre acima do teclado
- **Acessibilidade Melhorada** - Fácil de alcançar e ver

### Funcionalidades
- **Sempre Visível** - Botão nunca fica escondido
- **Posição Segura** - 50% da altura garante visibilidade
- **UX Consistente** - Mesmo comportamento em todas as telas
- **Fácil Acesso** - Usuário sempre consegue fechar teclado

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.25] - 2025-01-27

### Adicionado
- **Botão "X" Reposicionado** - Agora fica colado no teclado
- **Posicionamento Intuitivo** - `bottom: 35%` para ficar acima do teclado
- **UX Melhorada** - Botão parece que vai fechar o teclado
- **Associação Visual** - Posição conecta botão com teclado

### Funcionalidades
- **Posição Lógica** - Botão fica onde faz sentido fechar teclado
- **Visual Intuitivo** - Usuário entende a função imediatamente
- **Acessibilidade** - Fácil de alcançar com o polegar
- **Consistência** - Mesmo posicionamento em todas as telas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.24] - 2025-01-27

### Adicionado
- **Botão "X" Exclusivo** - `returnKeyType="none"` remove botão do teclado
- **Controle Total** - Apenas o botão "X" flutuante para fechar
- **UX Limpa** - Sem botões conflitantes no teclado
- **Interface Simplificada** - Um único botão para fechar

### Funcionalidades
- **Sem Conflito** - Não há mais botão "Search" no teclado
- **Botão Único** - Apenas o "X" flutuante para fechar
- **UX Consistente** - Mesmo comportamento em todos os campos
- **Interface Limpa** - Sem elementos desnecessários

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.23] - 2025-01-27

### Adicionado
- **Botão "X" Flutuante** - Aparece quando teclado está aberto
- **Fechamento Intuitivo** - Botão grande e visível para fechar teclado
- **Detecção de Teclado** - Listeners para mostrar/ocultar botão
- **Posicionamento Fixo** - Botão sempre visível quando necessário

### Funcionalidades
- **UX Intuitiva** - Botão "X" é universalmente reconhecido
- **Fechamento Fácil** - Um toque fecha o teclado
- **Visibilidade Garantida** - Botão sempre aparece quando teclado está aberto
- **Design Consistente** - Mesmo estilo em todas as telas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.22] - 2025-01-27

### Adicionado
- **Botão "Buscar" em Português** - `returnKeyType="search"` mostra texto em português
- **Localização iOS** - Texto em português no iPhone
- **UX Localizada** - Interface em português
- **Funcionalidade Mantida** - Botão sempre aparece e funciona

### Funcionalidades
- **Texto em Português** - "Buscar" em vez de "GO"
- **iOS Localizado** - Mostra texto em português
- **Android Compatível** - Mantém funcionamento
- **Funcionalidade Garantida** - Botão sempre aparece

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.21] - 2025-01-27

### Adicionado
- **Botão "Ir" em Português** - `returnKeyType="go"` mostra texto em português
- **Localização Melhorada** - Texto em português no iOS
- **UX Localizada** - Interface em português
- **Funcionalidade Mantida** - Botão sempre aparece e funciona

### Funcionalidades
- **Texto em Português** - "Ir" em vez de "Done"
- **iOS Localizado** - Mostra texto em português
- **Android Compatível** - Mantém funcionamento
- **Funcionalidade Garantida** - Botão sempre aparece

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.20] - 2025-01-27

### Adicionado
- **Botão "Done" Confiável** - `returnKeyType="done"` sempre mostra botão
- **Funcionalidade Garantida** - Botão sempre aparece no teclado
- **UX Consistente** - Comportamento previsível
- **Compatibilidade Total** - Funciona em todas as situações

### Funcionalidades
- **Botão Sempre Visível** - "Done" aparece sempre
- **Fechamento Garantido** - Teclado fecha ao pressionar
- **Comportamento Previsível** - Mesmo em todas as plataformas
- **Funcionalidade Básica** - Usuário consegue fechar teclado

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.19] - 2025-01-27

### Adicionado
- **Botão "Concluído" iOS** - `returnKeyType="default"` mostra "Concluído" no iPhone
- **Compatibilidade iOS** - Texto em português no iOS
- **Consistência Total** - "Concluído" em ambas as plataformas
- **UX Localizada** - Interface completamente em português

### Funcionalidades
- **Texto Correto iOS** - "Concluído" em vez de "Done"
- **iOS Compatível** - Funciona corretamente no iPhone
- **Android Compatível** - Mantém funcionamento no Android
- **Experiência Consistente** - Mesmo em todas as plataformas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.18] - 2025-01-27

### Adicionado
- **Botão "Concluído" Universal** - `returnKeyType="done"` em todos os campos
- **Compatibilidade Android** - Mostra "Concluído" em português no Android
- **Consistência Total** - Mesmo comportamento em iOS e Android
- **UX Unificada** - Interface padronizada

### Funcionalidades
- **Texto Correto** - "Concluído" em vez de "Done"
- **Android Compatível** - Funciona corretamente no Android
- **iOS Compatível** - Mantém funcionamento no iOS
- **Experiência Consistente** - Mesmo em todas as plataformas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.17] - 2025-01-27

### Adicionado
- **Botão "Concluído" em Português** - `returnKeyType="default"` mostra texto localizado
- **Navegação Inteligente** - `returnKeyType="next"` para campos intermediários
- **UX Localizada** - Botões em português para usuários brasileiros
- **Comportamento Natural** - Como outros apps brasileiros

### Funcionalidades
- **Texto Localizado** - "Concluído" em vez de "Done"
- **Navegação Fluida** - "Próximo" para campos intermediários
- **Consistência Cultural** - Interface em português
- **Experiência Familiar** - Comportamento esperado

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.16] - 2025-01-27

### Adicionado
- **Botão "Concluído"** - `returnKeyType="done"` em todos os campos
- **Fechamento Automático** - `blurOnSubmit={true}` fecha teclado
- **UX Melhorada** - Usuários menos técnicos conseguem usar
- **Acessibilidade** - Botão claro para fechar teclado

### Funcionalidades
- **Teclado Intuitivo** - Botão "Concluído" em todos os campos
- **Fechamento Fácil** - Um toque fecha o teclado
- **Navegação Natural** - Usuário não fica "preso" no teclado
- **Compatibilidade** - Funciona em iOS e Android

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.15] - 2025-01-27

### Adicionado
- **KeyboardAvoidingView** - Solução robusta para teclado
- **Comportamento iOS/Android** - `padding` para iOS, `height` para Android
- **Padding Horizontal** - Espaço nas laterais do modal
- **Padding Inferior Triplo** - Mais espaço para o teclado
- **Keyboard Dismiss** - `keyboardDismissMode="interactive"`

### Funcionalidades
- **Scroll Automático** - Modal ajusta automaticamente
- **Campo Sempre Visível** - Campo "Aulas Anteriores" não fica escondido
- **Comportamento Nativo** - Usa APIs nativas do React Native
- **Compatibilidade Total** - iOS e Android

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.14] - 2025-01-27

### Adicionado
- **Scroll Automático** - Modal rola para cima quando teclado abre
- **Keyboard Handling** - `keyboardShouldPersistTaps="handled"`
- **Padding Extra** - Espaço inferior para evitar sobreposição
- **ScrollView Otimizado** - Sem indicador de scroll vertical

### Funcionalidades
- **Campo Visível** - Campo "Aulas Anteriores" não fica escondido
- **UX Melhorada** - Teclado não cobre campos importantes
- **Scroll Suave** - Transição natural quando teclado abre/fecha
- **Compatibilidade** - Funciona em todas as telas com modais

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.13] - 2025-01-27

### Adicionado
- **Presenças Históricas** - Sistema para migrar dados do caderno
- **Campo "Aulas Anteriores"** - Apenas no cadastro de novos alunos
- **Criação Automática** - Presenças históricas criadas automaticamente
- **Tipo de Presença** - 'historico' vs 'chamada' na tabela presenca
- **Funções de Contagem** - Total, históricas e chamadas separadas

### Funcionalidades
- **Migração de Dados** - Professor não perde histórico do caderno
- **Presenças Retroativas** - Criadas com datas passadas (uma por semana)
- **Interface Inteligente** - Campo só aparece para novos alunos
- **Feedback Visual** - Confirmação de quantas presenças foram criadas
- **Separação Clara** - Históricas vs presenças de chamadas

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.12] - 2025-01-27

### Adicionado
- **Edição de Turma** - Botão ✏️ para editar dados da turma
- **Exclusão de Turma** - Botão 🗑️ para excluir turma
- **Visualização de Alunos** - Botão 👥 para ver alunos da turma
- **Modal de Turma** - Interface completa para criar/editar
- **Modal de Alunos** - Lista alunos vinculados à turma
- **Confirmação de Exclusão** - Alert antes de excluir turma

### Funcionalidades
- **Editar Turma** - Modificar nome, local, horário
- **Excluir Turma** - Remover turma com confirmação
- **Ver Alunos** - Lista todos os alunos da turma
- **Interface Consistente** - Mesmo padrão dos alunos
- **Validação** - Campos obrigatórios mantidos
- **Feedback Visual** - Mensagens de sucesso/erro

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.11] - 2025-01-27

### Adicionado
- **Edição de Aluno** - Botão ✏️ para editar dados do aluno
- **Exclusão de Aluno** - Botão 🗑️ para excluir aluno
- **Modal Inteligente** - Mesmo modal para criar e editar
- **Confirmação de Exclusão** - Alert de confirmação antes de excluir
- **Títulos Dinâmicos** - "Novo Aluno" ou "Editar Aluno"
- **Botões Dinâmicos** - "Salvar Aluno" ou "Atualizar Aluno"

### Funcionalidades
- **Editar Aluno** - Modificar nome, faixa, grau, aulas anteriores, foto
- **Excluir Aluno** - Remover aluno com confirmação
- **Interface Consistente** - Mesmo modal para ambas operações
- **Validação** - Campos obrigatórios mantidos
- **Feedback Visual** - Mensagens de sucesso/erro

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.10] - 2025-01-27

### Adicionado
- **Grau 0 (Sem Graduação)** - Alunos que ainda não se graduaram
- **Sistema de Graus Completo** - 0 = sem graduação, 1-4 para faixas coloridas, 1-7 para preta
- **Interface Atualizada** - Mostra "Sem graduação" para grau 0
- **Dados de Exemplo** - Alunos com grau 0 e diferentes graus
- **Validação de Graus** - Diferentes graus por faixa

### Funcionalidades
- **Grau 0** - Para alunos que entraram hoje
- **Graus por Faixa** - Faixas coloridas: 1-4, Preta: 1-7
- **Interface Intuitiva** - Mostra status de graduação claramente
- **Dados Realistas** - Alunos em diferentes estágios de graduação

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Sistema de Graduação** - Marcar quando aluno gradua

## [0.1.9] - 2025-01-27

### Adicionado
- **Câmera e Galeria Funcionais** - Implementação completa com expo-image-picker
- **Permissões Configuradas** - Câmera e galeria com mensagens explicativas
- **Conversão para Base64** - Fotos salvas como string base64 no AsyncStorage
- **Edição de Imagem** - Crop quadrado 1:1 para fotos dos alunos
- **Qualidade Otimizada** - 80% de qualidade para economizar espaço
- **Tratamento de Erros** - Mensagens amigáveis para problemas de permissão

### Funcionalidades
- **Câmera Real** - Tirar fotos diretamente no app
- **Galeria Real** - Selecionar fotos da galeria
- **Permissões Automáticas** - Solicita permissões quando necessário
- **Base64 Storage** - Compatível com AsyncStorage
- **Interface Intuitiva** - Fácil de usar e entender

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Edição de Alunos** - Editar dados existentes

## [0.1.8] - 2025-01-27

### Adicionado
- **Cadastro de Aluno com Foto** - Modal completo para cadastro
- **Seleção de Faixa** - Botões visuais para escolher faixa atual
- **Foto do Aluno** - Suporte a fotos (base64 string)
- **Placeholder de Foto** - Círculo com cor da faixa e inicial do nome
- **Modal Responsivo** - Interface amigável para cadastro
- **Validação de Dados** - Campos obrigatórios e numéricos

### Funcionalidades
- **Modal de Cadastro** - Interface completa para novo aluno
- **Seleção Visual de Faixa** - Botões coloridos por faixa
- **Sistema de Fotos** - Preparado para câmera/galeria (base64)
- **Placeholder Inteligente** - Mostra inicial do nome na cor da faixa
- **Interface Intuitiva** - Fácil de usar e entender

### Próximo Passo
- **Implementar Câmera/Galeria** - Usar expo-image-picker
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar

## [0.1.7] - 2025-01-27

### Adicionado
- **Tela de Configuração de Graduação** - Professor personaliza critérios
- Campos adicionais: `aulas_totais` e `tempo_minimo_na_faixa`
- Critérios realistas: Branca (40 aulas), Azul (75 aulas), Roxa (80 aulas), Marrom (85 aulas)
- Interface intuitiva para editar critérios
- Validação de dados de entrada
- Informações explicativas sobre cada campo
- **Tempo mínimo na faixa** - Tempo obrigatório com a faixa atual

### Funcionalidades
- **Configuração Personalizada** - Professor define seus critérios
- **Critérios Realistas** - Baseados na prática real do Jiu-Jitsu
- **Interface Amigável** - Fácil de usar e entender
- **Validação de Dados** - Previne erros de entrada
- **Explicações Detalhadas** - Professor entende cada campo
- **Tempo Obrigatório** - Aluno deve ficar X tempo com a faixa antes de graduar

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Alertas de Graduação** - Notificações automáticas

## [0.1.6] - 2025-01-27

### Adicionado
- **Sistema de Graduação** - Objetivo principal do app
- Campo `faixa_atual` nos alunos (branca, azul, roxa, marrom, preta)
- Critérios de graduação padrão (20, 30, 40, 50, 60 aulas)
- Interface `CriterioGraduacao` para configuração
- Dados de exemplo com faixas diferentes
- Documentação atualizada com foco na graduação

### Funcionalidades
- **Controle de Faixas** - Cada aluno tem faixa atual
- **Critérios Padrão** - Aulas necessárias por faixa
- **Base para Relatórios** - Sistema preparado para graduação
- **Dados Realistas** - Alunos com faixas diferentes

### Próximo Passo
- **Relatórios de Graduação** - Dashboard principal
- **Cálculo de Frequência** - Quem está apto a graduar
- **Alertas de Graduação** - Notificações automáticas

## [0.1.5] - 2025-01-27

### Adicionado
- Tela de Aulas completa
- Fluxo correto de chamada: Turma → Aula → Alunos
- Seleção de aula na chamada
- Criação de aulas com conteúdo e data
- Status das aulas (Planejada, Em Andamento, Finalizada)
- Documentação completa do projeto (PROJECT_DOCS.md)

### Corrigido
- Sistema de chamada agora segue o fluxo correto
- Seleção de turma e aula separadas
- Presenças vinculadas à aula específica
- Interface mais intuitiva

### Funcionalidades
- **Tela de Aulas** - Criar e gerenciar aulas por turma
- **Chamada Correta** - Selecionar turma → aula → marcar presença
- **Status Visual** - Cores diferentes para cada status
- **Documentação** - Fluxo completo documentado

## [0.1.4] - 2025-01-27

### Adicionado
- Sistema completo de chamada de presença
- Seleção de turma para chamada
- Criação automática de aula do dia
- Marcação de presença por toque
- Contador de presentes em tempo real
- Finalização de aula
- Interface visual para presença (✅/❌)
- Status da aula (Em Andamento/Finalizada)

### Funcionalidades
- **Seleção de Turma** - Escolher qual turma fazer chamada
- **Aula Automática** - Cria aula do dia automaticamente
- **Presença Interativa** - Toque para marcar/desmarcar
- **Contador Visual** - Mostra quantos alunos estão presentes
- **Finalização** - Botão para finalizar a aula

## [0.1.3] - 2025-01-27

### Corrigido
- Títulos das telas encurtados para não cortar nos cantos arredondados
- SafeAreaView implementado corretamente para usar toda a tela
- Header padrão removido para evitar conflitos
- StatusBar com cor da logo aplicada
- Layout otimizado para iPhone 13 Pro

### Melhorado
- Interface mais limpa sem header duplicado
- Melhor uso do espaço da tela
- Títulos mais concisos e legíveis

## [0.1.2] - 2025-01-27

### Corrigido
- Problema de incompatibilidade do Worklets com Expo Go
- Volta para navegação por tabs (mais estável)
- SafeAreaView implementado para usar toda a tela
- Títulos otimizados para iPhone 13 Pro

### Removido
- Drawer navigation (causava conflitos com Expo Go)
- Dependências problemáticas (react-native-reanimated)

## [0.1.1] - 2025-01-27

### Adicionado
- Menu hambúrguer (drawer navigation) substituindo tabs
- Drawer personalizado com logo e branding
- Navegação por gestos (swipe lateral)
- Menu ocupa 80% da largura da tela
- Footer com versão do app

### Corrigido
- Layout agora usa toda a tela do iPhone
- Menu hambúrguer mais elegante e profissional
- Navegação mais intuitiva com gestos

## [0.1.0] - 2025-01-27

### Adicionado
- Sistema de banco de dados AsyncStorage (compatível com Expo Go)
- Tela de gestão de turmas com CRUD completo
- SafeAreaView para compatibilidade com iPhone 13 Pro
- Títulos otimizados para telas com cantos arredondados
- Dados de exemplo para teste das funcionalidades
- Sistema de navegação com ícones Ionicons
- Responsividade aprimorada para diferentes resoluções

### Corrigido
- Problema de importação do expo-sqlite no Expo Go
- Texto cortado nos cantos arredondados do iPhone
- Layout responsivo para dispositivos com safe area

## [0.0.1] - 2024-12-19

### Adicionado
- Estrutura inicial do projeto JiuJitsuJotter
- Definição da arquitetura: Mobile (React Native) + Web (React) + Backend (Node.js)
- Estratégia de sincronização robusta com versionamento para dados críticos de graduação
- Paleta de cores baseada na logo oficial (preto, branco, laranja, amarelo)
- Foco no professor como cliente principal (multi-turmas, multi-academias)
- Estrutura de pastas organizada por projeto (mobile/, web/, backend/, shared/, docs/)
- Package.json configurado para cada projeto com dependências específicas
- Tema compartilhado com cores da logo oficial
- Tipos TypeScript compartilhados entre projetos
- Constantes e configurações centralizadas
- README.md com documentação completa da estrutura
- Configuração Expo para desenvolvimento iOS sem Mac
- Estrutura mobile com Expo + React Navigation
- Telas básicas implementadas (Alunos, Chamada, Relatórios)
- Tema visual aplicado com cores da logo oficial
- Projeto Expo atualizado para SDK 54 (compatível com Expo Go atual)
- Assets da logo oficial integrados (ícone, splash screen, favicon)
- App.tsx personalizado com logo e tema visual da marca
- Sistema de responsividade completo para diferentes resoluções
- Navegação por abas responsiva (Alunos, Chamada, Relatórios)
- Tema visual responsivo com cores da logo oficial
- Utilitários de responsividade para textos, espaçamentos e layouts
- Suporte a diferentes tipos de dispositivos (pequeno, médio, grande, tablet)

### Conceito Principal
Aplicativo mobile-first para controle de frequência e graduação em artes marciais com interface ultra-simples e relatórios específicos para critérios de faixa.

### Funcionalidades Core Definidas
1. Gestão de Alunos por Turma
2. Sistema de Chamada Inteligente com Planejamento de Aulas
3. Controle de Graduação Personalizado
4. Relatórios para Graduação
5. Sincronização Offline-First com Versionamento

### Stack Tecnológica
- **Mobile**: React Native + SQLite (offline-first)
- **Web**: React + TypeScript (gestão e relatórios)
- **Backend**: Node.js + Express + MySQL
- **Sincronização**: Delta/Changeset com versionamento
- **Autenticação**: JWT + Refresh Tokens

### Estrutura do Projeto
```
JiuJitsuJotter/
├── mobile/          # App React Native
├── web/             # Dashboard Web React
├── backend/         # API Node.js + Express
├── shared/          # Tipos e utilitários compartilhados
└── docs/            # Documentação
```