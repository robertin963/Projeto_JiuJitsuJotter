# CHANGELOG - JiuJitsuJotter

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