# AI Language Tutor - Agente de Ensino de Idiomas

## Visão Geral

Este é um agente de IA completo para ensino de idiomas (inglês) com foco em conversação interativa, criação de planos de estudo personalizados e feedback instantâneo.

## Funcionalidades Principais

### 1. Avaliação Inicial Personalizada
- Coleta informações sobre o aluno (nome, nível, objetivos, tempo disponível)
- Gera um plano de estudos customizado baseado no perfil

### 2. Planos de Estudo Estruturados
O agente cria planos adaptados para 3 níveis:

#### Iniciante (A1-A2)
- Tópicos: cumprimentos, rotina diária, família, comida, compras
- Gramática: Present Simple, artigos, pronomes, perguntas básicas

#### Intermediário (B1-B2)
- Tópicos: viagens, trabalho, saúde, tecnologia, cultura
- Gramática: Past Simple/Continuous, Present Perfect, modais, voz passiva

#### Avançado (C1-C2)
- Tópicos: política, economia, ciência, filosofia, negociações
- Gramática: estruturas avançadas, subjuntivo, condicionais complexos

### 3. Sistema de Conversação Interativa
- Chat em tempo real com a IA
- Respostas contextualizadas baseadas no histórico da conversa
- Perguntas de acompanhamento adaptadas ao nível do aluno

### 4. Análise e Correção Automática
O agente detecta e corrige automaticamente:
- Erros de concordância sujeito-verbo (he/she/it + does/has/goes)
- Uso incorreto de artigos (a/an)
- Confusão entre contrações (your/you're, its/it's)
- E muito mais!

### 5. Feedback Inteligente
- Correções explicadas de forma clara
- Sugestões para melhorar a complexidade das frases
- Dicas personalizadas baseadas no nível

### 6. Acompanhamento de Progresso
Estatísticas em tempo real:
- Total de mensagens enviadas
- Número de correções recebidas
- Dias de estudo consecutivos
- Nível atual

## Como Usar

### Passo 1: Acesse o Tutor
1. Abra o arquivo `language-tutor.html` no navegador
2. Ou clique no link "AI Language Tutor" no menu do site principal

### Passo 2: Avaliação Inicial
1. Clique em "Começar Agora"
2. Preencha o formulário com suas informações:
   - Nome
   - Nível de inglês (iniciante, intermediário, avançado)
   - Objetivo principal (viagem, trabalho, estudos, etc.)
   - Tempo disponível por dia

### Passo 3: Receba seu Plano Personalizado
- O agente irá gerar um plano de estudos completo
- Visualize os tópicos, gramática e estrutura das aulas
- Leia as dicas para o sucesso

### Passo 4: Comece a Conversar
1. Clique em "Começar a Conversar"
2. O tutor iniciará a conversa com uma pergunta
3. Responda em inglês (não tenha medo de errar!)
4. Receba feedback instantâneo e correções
5. Continue a conversa naturalmente

### Passo 5: Acompanhe seu Progresso
- Acesse a seção "Progresso" no menu
- Veja suas estatísticas
- Revise as correções recentes para aprender com os erros

## Exemplos de Uso

### Exemplo 1: Iniciante
**Tutor:** "Hello! What's your name?"
**Aluno:** "My name is João and I have 25 years."
**Tutor:** "I noticed a small mistake: 'I have 25 years'

✏️ In English, we say 'I am 25 years old' (not 'have')

Nice to meet you, João! Tell me more about yourself. What do you like to do?"

### Exemplo 2: Intermediário
**Tutor:** "Have you traveled anywhere interesting recently?"
**Aluno:** "Yes, I gone to Paris last month. It was amazing!"
**Tutor:** "I noticed a small mistake: 'I gone'

✏️ Use 'I went' (Past Simple) for completed actions

Paris is wonderful! What did you enjoy most about the trip?"

### Exemplo 3: Avançado
**Tutor:** "What's your opinion on the impact of technology on society?"
**Aluno:** "Technology have changed society in many ways..."
**Tutor:** "I noticed a small mistake: 'Technology have'

✏️ Use 'has' with singular subjects like 'technology'

Excellent topic! Could you elaborate on the most significant changes you've observed?"

## Arquitetura do Agente

### Classe Principal: `LanguageTutorAgent`

#### Propriedades:
- `userData`: Informações do aluno
- `conversationHistory`: Histórico de conversas
- `corrections`: Lista de correções realizadas
- `statistics`: Estatísticas de uso
- `knowledge`: Banco de conhecimento (tópicos, gramática, conversas)

#### Métodos Principais:
- `generateStudyPlan()`: Cria plano personalizado
- `analyzeMessage()`: Analisa mensagem do aluno para erros
- `generateResponse()`: Gera resposta contextualizada
- `generateCorrection()`: Formata correções
- `updateStatistics()`: Atualiza estatísticas de progresso

### Banco de Conhecimento
O agente possui um banco de dados estruturado com:
- Tópicos por nível
- Pontos gramaticais por nível
- Iniciadores de conversa contextualizados
- Padrões de erros comuns para detecção automática

### Sistema de Detecção de Erros
Utiliza expressões regulares para identificar:
- Concordância sujeito-verbo
- Uso de artigos
- Contrações e possessivos
- Confusões comuns de palavras

## Tecnologias Utilizadas

- **HTML5**: Estrutura da interface
- **CSS3**: Estilização moderna com gradientes e animações
- **JavaScript (ES6+)**: Lógica do agente de IA
- **LocalStorage**: Persistência de dados do usuário

## Recursos Adicionais

### Responsivo
- Interface totalmente adaptável para mobile
- Menu hambúrguer para dispositivos pequenos
- Chat otimizado para telas pequenas

### Armazenamento Local
- Dados do usuário salvos no navegador
- Histórico de conversas mantido entre sessões
- Estatísticas persistentes

### Interface Moderna
- Design limpo e profissional
- Gradientes vibrantes
- Animações suaves
- Feedback visual claro

## Possíveis Melhorias Futuras

1. **Integração com API de IA real** (Claude, GPT-4, etc.)
2. **Sistema de reconhecimento de voz** para prática de pronúncia
3. **Exercícios interativos** de gramática e vocabulário
4. **Gamificação** com pontos, badges e níveis
5. **Modo de exames** com simulados de TOEFL, IELTS, etc.
6. **Suporte para mais idiomas** (espanhol, francês, alemão)
7. **Sala de aula virtual** para múltiplos alunos
8. **Relatórios detalhados** de progresso em PDF

## Dicas para Professores

Se você é um professor usando este sistema:

1. **Incentive erros**: Explique que errar é parte do aprendizado
2. **Revise correções**: Peça aos alunos para reverem as correções recebidas
3. **Pratique regularmente**: Conversas diárias, mesmo curtas, são mais efetivas
4. **Varie os tópicos**: Use diferentes contextos para expandir vocabulário
5. **Combine com outros métodos**: Use junto com aulas presenciais e materiais tradicionais

## Suporte e Contribuições

Para reportar bugs ou sugerir melhorias, entre em contato com o desenvolvedor.

## Licença

Este projeto foi criado para fins educacionais.

---

**Boa sorte nos estudos! Practice makes perfect! 🚀**
