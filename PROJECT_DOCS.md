# JiuJitsuJotter - Documentação do Projeto

## 📋 Visão Geral
Sistema mobile para gestão de aulas de Jiu-Jitsu, focado no professor como cliente principal.

## 🎯 **OBJETIVO PRINCIPAL: CONTROLE DE GRADUAÇÃO**
**A principal finalidade é ajudar o professor a saber quem está apto a graduar e mostrar isso claramente.**

### Sistema de Graduação:
- **Controle de frequência** - Quantas aulas o aluno frequentou
- **Critérios de graduação** - Definir quantas aulas são necessárias para cada faixa
- **Alertas de graduação** - Notificar quando aluno está apto
- **Histórico de graduações** - Acompanhar progresso do aluno

## 🎯 Fluxo Principal do Sistema

### 1. **Gestão de Turmas**
- Professor cadastra turmas
- Cada turma tem: nome, local da academia, horário
- Professor pode ter múltiplas turmas em academias diferentes

### 2. **Gestão de Alunos**
- Professor cadastra alunos
- **VINCULA aluno à turma específica**
- Cada aluno pertence a uma turma
- **Define faixa atual do aluno** (branca, azul, roxa, marrom, preta)
- **Define aulas anteriores** (quantas aulas já fez antes do sistema)

### 3. **Gestão de Aulas**
- Professor cria aulas
- **VINCULA aula à turma específica**
- Define conteúdo da aula (o que será ensinado)
- Aula tem status: planejada, em_andamento, finalizada

### 4. **Sistema de Chamada**
- Professor escolhe a **TURMA**
- Professor escolhe a **AULA** (daquela turma)
- Sistema lista os **ALUNOS** daquela turma
- Professor marca presença dos alunos
- **Sistema calcula automaticamente a frequência**

### 5. **Sistema de Graduação** ⭐ **PRINCIPAL**
- **Controle de frequência por aluno**
- **Critérios de graduação por faixa**
- **Alertas quando aluno está apto a graduar**
- **Relatórios de graduação**

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais:
1. **professores** - Dados do professor
2. **turmas** - Turmas do professor (vinculadas ao professor)
3. **alunos** - Alunos (vinculados à turma)
   - **faixa_atual** - Faixa atual do aluno (branca, azul, roxa, marrom, preta)
   - **grau_atual** - Grau atual (1-4 para coloridas, 1-7 para preta)
   - **aulas_anteriores** - Aulas feitas antes do sistema
   - **ultima_graduacao** - Data da última graduação
4. **aulas** - Aulas (vinculadas à turma)
5. **presencas** - Presenças (vinculadas à aula e ao aluno)
6. **criterios_graduacao** - Critérios por faixa (novo)

### Relacionamentos:
- Professor → Múltiplas Turmas
- Turma → Múltiplos Alunos
- Turma → Múltiplas Aulas
- Aula → Múltiplas Presenças
- Aluno → Múltiplas Presenças (em diferentes aulas)
- **Aluno → Critérios de Graduação (por faixa)**

## 🎨 Design e UX

### Cores da Logo:
- **Primária**: Laranja (#FF6B35)
- **Secundária**: Amarelo (#FFD23F)
- **Fundo**: Preto (#000000)
- **Texto**: Branco (#FFFFFF)

### Cores das Faixas:
- **Branca**: #FFFFFF
- **Azul**: #0000FF
- **Roxa**: #800080
- **Marrom**: #8B4513
- **Preta**: #000000

### Princípios:
- **Ultra-simplicidade** - Interface minimalista
- **Mobile-first** - Otimizado para celular
- **Offline-first** - Funciona sem internet
- **Responsivo** - Adapta a diferentes telas
- **Foco na graduação** - Objetivo principal sempre visível

## 📱 Telas Principais

### 1. **Turmas** (📚)
- Listar turmas do professor
- Criar nova turma
- Editar turma existente
- Deletar turma

### 2. **Alunos** (👥)
- Selecionar turma
- Listar alunos da turma
- Adicionar aluno à turma
- **Definir faixa atual do aluno**
- **Definir aulas anteriores**
- Editar aluno
- Deletar aluno

### 3. **Aulas** (📅)
- Selecionar turma
- Listar aulas da turma
- Criar nova aula
- Definir conteúdo da aula
- Editar aula

### 4. **Chamada** (📋)
- Selecionar turma
- Selecionar aula (da turma)
- Listar alunos da turma
- Marcar presença
- Finalizar aula

### 5. **Relatórios** (📊) - **FOCO NA GRADUAÇÃO**
- **Dashboard de graduação** - Alunos aptos a graduar
- **Frequência por aluno** - Quantas aulas frequentou
- **Progresso de graduação** - Quanto falta para próxima faixa
- **Histórico de graduações** - Quando graduou

### 6. **Configuração** (⚙️) - **CRITÉRIOS PERSONALIZADOS**
- **Critérios de graduação** - Professor define suas regras
- **Aulas por grau** - Quantas aulas para cada faixa
- **Aulas totais** - Total necessário para estar apto
- **Tempo mínimo na faixa** - Tempo obrigatório com a faixa atual
- **Configuração realista** - Baseada na prática do Jiu-Jitsu

## 🔄 Fluxo de Sincronização

### Estratégia Offline-First:
1. **Dados locais** - SQLite/AsyncStorage
2. **Sincronização** - Quando houver internet
3. **Conflitos** - Resolução por timestamp
4. **Backup** - Dados críticos de graduação

## 🚀 Próximas Implementações

### Prioridade Alta:
1. **Sistema de Graduação** - Critérios e alertas
2. **Relatórios de Graduação** - Dashboard principal
3. **Configuração de Critérios** - Aulas por faixa

### Prioridade Média:
1. **Edição de dados** - Turmas e alunos
2. **Fotos de alunos** - Upload de fotos
3. **Notificações** - Lembretes de graduação

### Prioridade Baixa:
1. **Backend** - Sincronização remota
2. **Web app** - Versão web
3. **Multi-professor** - Sistema completo

## 📝 Notas Importantes

### Fluxo Correto da Chamada:
1. Professor vai em "Chamada"
2. Seleciona a **TURMA**
3. Seleciona a **AULA** (daquela turma)
4. Sistema mostra alunos da turma
5. Professor marca presença
6. Finaliza aula

### Sistema de Graduação:
1. **Configurar critérios** - Quantas aulas por faixa
2. **Cadastrar alunos** - Com faixa atual e aulas anteriores
3. **Fazer chamadas** - Marcar presença nas aulas
4. **Ver relatórios** - Quem está apto a graduar
5. **Graduar aluno** - Atualizar faixa e resetar contador

### Dados de Exemplo:
- Professor: "Professor Exemplo"
- Turmas: "Turma Manhã", "Turma Noite"
- Alunos: Vinculados às turmas com faixas e graus
- Aulas: Vinculadas às turmas
- **Critérios Realistas**:
  - Branca → Azul: 40 aulas (200 totais, 1 ano na faixa)
  - Azul → Roxa: 75 aulas (300 totais, 2 anos na faixa)
  - Roxa → Marrom: 80 aulas (320 totais, 1.5 anos na faixa)
  - Marrom → Preta: 85 aulas (340 totais, 1.5 anos na faixa)
  - Preta → Preta 1º: Segue tempo mínimo CBJJ

## 🔧 Tecnologias

### Mobile:
- **React Native** + **Expo**
- **AsyncStorage** (compatível com Expo Go)
- **React Navigation** (tabs)
- **TypeScript**

### Backend (futuro):
- **Node.js** + **Express**
- **MySQL/PostgreSQL**
- **API REST**

### Web (futuro):
- **React** + **TypeScript**
- **Material-UI** ou **Tailwind**

---

**Última atualização**: 27/01/2025
**Versão atual**: 0.1.30
**Objetivo principal**: Controle de graduação
