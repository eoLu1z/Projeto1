# 🚀 Plano Completo: Agente IA Avançado para Ensino de Idiomas

## 📋 Visão Geral

Este documento descreve o plano completo para transformar o agente de ensino de idiomas em uma plataforma avançada com IA real, exercícios interativos e sistema de progressão gamificado.

---

## 🎯 Objetivos Principais

1. **Integrar IA Real** (Claude, GPT-4 ou Gemini) para conversação natural
2. **Sistema de Progressão** com níveis, XP e conquistas
3. **Exercícios Interativos** variados e contextualizados
4. **Avaliação de Fluência** automática e precisa
5. **Reconhecimento de Voz** para prática de pronúncia
6. **Dashboard Analítico** com insights de aprendizado

---

## 📊 Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────┐
│                   FRONTEND (React)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │   Chat   │  │ Exercícios│  │Dashboard │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────┬───────────────────────────────┘
                      │
         ┌────────────▼────────────┐
         │   API PROXY (Node.js)   │
         │  ┌──────────────────┐   │
         │  │ Rate Limiting    │   │
         │  │ Autenticação     │   │
         │  │ Cache Redis      │   │
         │  └──────────────────┘   │
         └────────────┬────────────┘
                      │
    ┌─────────────────┼─────────────────┐
    │                 │                 │
┌───▼───┐      ┌──────▼──────┐   ┌─────▼─────┐
│Claude │      │  Database   │   │ Speech API│
│  API  │      │ (PostgreSQL)│   │  (Google) │
└───────┘      └─────────────┘   └───────────┘
```

---

## 🔥 FASE 1: Integração com IA Real

### 1.1 Setup do Backend (Node.js + Express)

**Arquivo: `server.js`**

```javascript
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
app.use(cors());
app.use(express.json());

// Rate limiting: 20 requisições por minuto
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20
});

app.use('/api/', limiter);

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

// Endpoint principal de conversação
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userLevel, conversationHistory } = req.body;

    const systemPrompt = generateSystemPrompt(userLevel);

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        ...conversationHistory,
        { role: "user", content: message }
      ]
    });

    const aiResponse = response.content[0].text;

    // Análise automática de erros
    const errors = await analyzeErrors(message, userLevel);

    res.json({
      response: aiResponse,
      errors: errors,
      suggestions: generateSuggestions(message, userLevel)
    });

  } catch (error) {
    console.error('Erro:', error);
    res.status(500).json({ error: 'Erro ao processar mensagem' });
  }
});

function generateSystemPrompt(level) {
  const prompts = {
    beginner: `You are a friendly English tutor for beginners (A1-A2 level).

Rules:
- Use simple vocabulary and short sentences
- Correct errors gently with examples
- Ask basic follow-up questions
- Encourage the student
- Use emojis occasionally to keep it fun
- If student makes mistakes, point them out kindly like: "I noticed you said X, but we usually say Y"`,

    intermediate: `You are an encouraging English tutor for intermediate students (B1-B2).

Rules:
- Use moderate vocabulary and varied sentence structures
- Explain grammar points when correcting
- Ask open-ended questions
- Introduce idioms and phrasal verbs gradually
- Challenge the student to use new structures
- Provide context for corrections`,

    advanced: `You are a professional English tutor for advanced students (C1-C2).

Rules:
- Use sophisticated vocabulary and complex structures
- Discuss abstract topics
- Focus on nuance and style
- Provide detailed feedback on expression
- Encourage critical thinking
- Point out subtle differences in meaning`
  };

  return prompts[level] || prompts.intermediate;
}

async function analyzeErrors(message, level) {
  // Usa Claude para análise detalhada de erros
  const analysisPrompt = `Analyze this English sentence for grammatical errors:

"${message}"

Student level: ${level}

Return a JSON array of errors in this format:
[
  {
    "type": "grammar|vocabulary|structure",
    "error": "the exact error",
    "correction": "correct form",
    "explanation": "brief explanation"
  }
]

If no errors, return empty array.`;

  const response = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 500,
    messages: [{ role: "user", content: analysisPrompt }]
  });

  try {
    return JSON.parse(response.content[0].text);
  } catch {
    return [];
  }
}

app.listen(3000, () => {
  console.log('🚀 Servidor rodando na porta 3000');
});
```

### 1.2 Frontend Atualizado (tutor-agent-advanced.js)

```javascript
class AdvancedLanguageTutor {
  constructor() {
    this.apiUrl = 'http://localhost:3000/api';
    this.conversationHistory = [];
  }

  async sendMessage(message) {
    const response = await fetch(`${this.apiUrl}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: message,
        userLevel: this.userData.level,
        conversationHistory: this.conversationHistory
      })
    });

    const data = await response.json();

    // Adiciona ao histórico
    this.conversationHistory.push(
      { role: "user", content: message },
      { role: "assistant", content: data.response }
    );

    return data;
  }
}
```

---

## 📈 FASE 2: Sistema de Progressão e Gamificação

### 2.1 Sistema de XP e Níveis

```javascript
class ProgressionSystem {
  constructor() {
    this.xpTable = {
      beginner: {
        levels: [
          { level: 1, xpRequired: 0, name: "Novice" },
          { level: 2, xpRequired: 100, name: "Learner" },
          { level: 3, xpRequired: 250, name: "Student" },
          { level: 4, xpRequired: 500, name: "Practitioner" },
          { level: 5, xpRequired: 1000, name: "Beginner Master" }
        ]
      },
      intermediate: {
        levels: [
          { level: 1, xpRequired: 0, name: "Explorer" },
          { level: 2, xpRequired: 200, name: "Conversationalist" },
          { level: 3, xpRequired: 500, name: "Speaker" },
          { level: 4, xpRequired: 1000, name: "Fluent Speaker" },
          { level: 5, xpRequired: 2000, name: "Intermediate Master" }
        ]
      },
      advanced: {
        levels: [
          { level: 1, xpRequired: 0, name: "Professional" },
          { level: 2, xpRequired: 300, name: "Expert" },
          { level: 3, xpRequired: 750, name: "Master" },
          { level: 4, xpRequired: 1500, name: "Elite" },
          { level: 5, xpRequired: 3000, name: "Virtuoso" }
        ]
      }
    };
  }

  calculateXP(activity) {
    const xpValues = {
      message: 10,
      correctSentence: 15,
      errorFixed: 20,
      exerciseComplete: 50,
      dailyStreak: 25,
      conversationComplete: 100
    };

    return xpValues[activity] || 10;
  }

  addXP(userId, amount) {
    const user = this.getUser(userId);
    user.xp += amount;

    const newLevel = this.checkLevelUp(user);
    if (newLevel) {
      this.triggerLevelUpReward(user, newLevel);
    }

    this.saveUser(user);
  }

  checkLevelUp(user) {
    const levelTable = this.xpTable[user.category].levels;
    const currentLevelData = levelTable.find(l => l.level === user.level);
    const nextLevelData = levelTable.find(l => l.level === user.level + 1);

    if (nextLevelData && user.xp >= nextLevelData.xpRequired) {
      user.level = nextLevelData.level;
      return nextLevelData;
    }

    return null;
  }
}
```

### 2.2 Sistema de Badges/Conquistas

```javascript
const achievements = [
  {
    id: 'first_conversation',
    name: 'First Steps',
    description: 'Complete your first conversation',
    icon: '🎯',
    xpReward: 50,
    condition: (stats) => stats.conversationsCount >= 1
  },
  {
    id: 'streak_7',
    name: 'Weekly Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    xpReward: 100,
    condition: (stats) => stats.currentStreak >= 7
  },
  {
    id: 'perfect_conversation',
    name: 'Perfectionist',
    description: 'Complete a conversation with zero errors',
    icon: '✨',
    xpReward: 150,
    condition: (stats) => stats.lastConversationErrors === 0
  },
  {
    id: 'grammar_master',
    name: 'Grammar Master',
    description: 'Fix 50 grammatical errors',
    icon: '📚',
    xpReward: 200,
    condition: (stats) => stats.totalErrorsFixed >= 50
  },
  {
    id: 'vocabulary_200',
    name: 'Word Collector',
    description: 'Learn 200 new words',
    icon: '📖',
    xpReward: 250,
    condition: (stats) => stats.newWordsLearned >= 200
  }
];
```

---

## 🎯 FASE 3: Exercícios Interativos

### 3.1 Tipos de Exercícios

#### A) Completar Diálogos

```javascript
class DialogueExercise {
  generate(level, topic) {
    return {
      type: 'dialogue',
      scenario: 'At a restaurant',
      dialogue: [
        { speaker: 'Waiter', text: 'Good evening! Welcome to our restaurant.' },
        { speaker: 'You', text: '__________', options: [
          'Thanks! I have a reservation.',
          'Thank! I having reservation.',
          'Thank you! I had reservation.'
        ]},
        { speaker: 'Waiter', text: 'May I have your name, please?' },
        { speaker: 'You', text: '__________' }
      ],
      correctAnswers: ['Thanks! I have a reservation.'],
      feedback: {
        correct: 'Perfect! Natural and grammatically correct.',
        wrong: 'Remember: "I have" for present simple, not "I having"'
      }
    };
  }
}
```

#### B) Ordenação de Palavras

```javascript
class WordOrderExercise {
  generate(level) {
    return {
      type: 'word_order',
      question: 'Organize the words to form a correct sentence:',
      words: ['have', 'been', 'I', 'learning', 'English', 'years', 'for', 'three'],
      correctAnswer: 'I have been learning English for three years',
      hints: [
        'Start with the subject (I)',
        'Use Present Perfect Continuous',
        'Time expression comes at the end'
      ]
    };
  }
}
```

#### C) Role-Playing Scenarios

```javascript
class RolePlayExercise {
  scenarios = {
    beginner: [
      {
        id: 'shopping',
        title: 'Shopping for Clothes',
        role: 'Customer',
        objective: 'Buy a shirt and ask about the price',
        hints: ['Use "How much...?"', 'Ask about sizes', 'Use polite expressions']
      },
      {
        id: 'directions',
        title: 'Asking for Directions',
        role: 'Tourist',
        objective: 'Find the nearest subway station',
        hints: ['Use "Excuse me..."', 'Ask "Where is...?"', 'Thank the person']
      }
    ],
    intermediate: [
      {
        id: 'job_interview',
        title: 'Job Interview',
        role: 'Candidate',
        objective: 'Answer questions about your experience',
        hints: ['Use past tenses', 'Describe achievements', 'Ask about the company']
      }
    ],
    advanced: [
      {
        id: 'business_negotiation',
        title: 'Business Negotiation',
        role: 'Sales Manager',
        objective: 'Negotiate a contract with a client',
        hints: ['Use conditional sentences', 'Make proposals', 'Handle objections']
      }
    ]
  };
}
```

---

## 📊 FASE 4: Sistema de Avaliação de Fluência

### 4.1 Métricas de Fluência

```javascript
class FluencyAnalyzer {
  async analyze(conversation) {
    const metrics = {
      vocabularyRichness: this.calculateVocabularyDiversity(conversation),
      grammarAccuracy: this.calculateGrammarScore(conversation),
      sentenceComplexity: this.calculateComplexity(conversation),
      responseTime: this.averageResponseTime(conversation),
      coherence: await this.analyzeCoherence(conversation),
      overall: 0
    };

    // Calcula score geral (0-100)
    metrics.overall = (
      metrics.vocabularyRichness * 0.25 +
      metrics.grammarAccuracy * 0.30 +
      metrics.sentenceComplexity * 0.20 +
      metrics.coherence * 0.25
    );

    return metrics;
  }

  calculateVocabularyDiversity(conversation) {
    const allWords = conversation.flatMap(msg =>
      msg.text.toLowerCase().match(/\b\w+\b/g) || []
    );

    const uniqueWords = new Set(allWords);
    const diversity = uniqueWords.size / allWords.length;

    return Math.min(diversity * 100, 100);
  }

  async analyzeCoherence(conversation) {
    // Usa IA para analisar coerência da conversa
    const prompt = `Analyze the coherence and flow of this conversation on a scale of 0-100:

${conversation.map(m => `${m.speaker}: ${m.text}`).join('\n')}

Consider:
- Topic consistency
- Logical flow
- Natural transitions
- Context awareness

Return only a number between 0-100.`;

    // Chama API de IA para análise
    const score = await this.callAIForAnalysis(prompt);
    return parseInt(score);
  }
}
```

### 4.2 Relatório de Progresso

```javascript
class ProgressReport {
  generateWeeklyReport(userId) {
    const stats = this.getWeeklyStats(userId);

    return {
      period: 'Last 7 days',
      summary: {
        totalMinutes: stats.studyTime,
        messagesExchanged: stats.messageCount,
        exercisesCompleted: stats.exerciseCount,
        errorsFixed: stats.errorCount,
        xpGained: stats.xpGained
      },
      fluencyScore: {
        current: stats.fluencyScore,
        change: stats.fluencyScore - stats.previousFluencyScore,
        breakdown: {
          vocabulary: 75,
          grammar: 82,
          pronunciation: 68,
          comprehension: 88
        }
      },
      strengths: [
        'Excellent use of present perfect tense',
        'Good variety in sentence structures',
        'Natural use of phrasal verbs'
      ],
      areasToImprove: [
        'Practice more with conditional sentences',
        'Work on preposition usage',
        'Expand business vocabulary'
      ],
      recommendations: [
        'Try the "Business Meeting" role-play scenario',
        'Complete the "Advanced Conditionals" exercise',
        'Read 2-3 articles per week on topics you enjoy'
      ]
    };
  }
}
```

---

## 🎤 FASE 5: Reconhecimento de Voz

### 5.1 Integração com Web Speech API

```javascript
class VoicePractice {
  constructor() {
    this.recognition = new (window.SpeechRecognition ||
                           window.webkitSpeechRecognition)();
    this.recognition.lang = 'en-US';
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
  }

  async startListening() {
    return new Promise((resolve, reject) => {
      this.recognition.start();

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const confidence = event.results[0][0].confidence;

        resolve({ transcript, confidence });
      };

      this.recognition.onerror = reject;
    });
  }

  async analyzePronunciation(spokenText, expectedText) {
    // Compara texto falado com o esperado
    const similarity = this.calculateSimilarity(spokenText, expectedText);

    // Usa IA para análise detalhada
    const analysis = await this.callPronunciationAPI(spokenText, expectedText);

    return {
      score: similarity * 100,
      feedback: analysis.feedback,
      specificIssues: analysis.issues,
      suggestions: analysis.suggestions
    };
  }

  calculateSimilarity(str1, str2) {
    // Algoritmo de Levenshtein para similaridade
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;

    if (longer.length === 0) return 1.0;

    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }
}
```

### 5.2 Exercícios de Pronúncia

```javascript
class PronunciationExercise {
  exercises = {
    beginner: [
      {
        phrase: "Hello, how are you?",
        focusWords: ["hello", "how"],
        audioExample: "/audio/hello.mp3",
        tips: "Stress on 'lo' in 'hello' and rise intonation on 'you'"
      },
      {
        phrase: "I would like a coffee, please.",
        focusWords: ["would", "coffee"],
        audioExample: "/audio/coffee.mp3",
        tips: "Reduce 'would' to 'wud', stress on 'cof'"
      }
    ],
    intermediate: [
      {
        phrase: "I've been working here for three years.",
        focusWords: ["been", "working", "years"],
        audioExample: "/audio/present_perfect.mp3",
        tips: "Contract 'have' to 've', stress on 'work' and 'years'"
      }
    ],
    advanced: [
      {
        phrase: "Had I known earlier, I would have acted differently.",
        focusWords: ["had", "known", "would have"],
        audioExample: "/audio/third_conditional.mp3",
        tips: "Use inversion 'Had I', reduce 'would have' to 'wuda'"
      }
    ]
  };
}
```

---

## 📱 FASE 6: Dashboard Analítico

### 6.1 Visualizações de Dados

```javascript
class AnalyticsDashboard {
  generateCharts(userId) {
    return {
      // Gráfico de progresso semanal
      weeklyProgress: {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Study Minutes',
            data: [30, 45, 20, 60, 40, 55, 35],
            borderColor: '#667eea',
            fill: true
          }]
        }
      },

      // Gráfico de distribuição de erros
      errorDistribution: {
        type: 'pie',
        data: {
          labels: ['Grammar', 'Vocabulary', 'Pronunciation', 'Structure'],
          datasets: [{
            data: [35, 25, 20, 20],
            backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe']
          }]
        }
      },

      // Heatmap de atividade
      activityHeatmap: {
        type: 'heatmap',
        data: this.generateActivityData(userId)
      },

      // Score de fluência ao longo do tempo
      fluencyTrend: {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{
            label: 'Fluency Score',
            data: [45, 52, 61, 68],
            borderColor: '#28a745',
            fill: false
          }]
        }
      }
    };
  }
}
```

---

## 🔧 Tecnologias Recomendadas

### Frontend
- **React** ou **Vue.js** para interface reativa
- **TailwindCSS** para estilização
- **Chart.js** ou **Recharts** para gráficos
- **Framer Motion** para animações

### Backend
- **Node.js + Express** para API
- **PostgreSQL** para banco de dados
- **Redis** para cache e rate limiting
- **JWT** para autenticação

### APIs de IA
- **Anthropic Claude** (melhor para conversação natural)
- **OpenAI GPT-4** (alternativa robusta)
- **Google Speech-to-Text** (reconhecimento de voz)

### Infraestrutura
- **Vercel** ou **Railway** para deploy do frontend
- **Render** ou **Fly.io** para deploy do backend
- **Cloudflare** para CDN e proteção

---

## 📅 Cronograma de Implementação

### Semana 1-2: Setup e Integração de IA
- [ ] Configurar backend Node.js
- [ ] Integrar API da Anthropic (Claude)
- [ ] Criar sistema de prompts por nível
- [ ] Implementar análise automática de erros
- [ ] Testar conversação básica

### Semana 3-4: Sistema de Progressão
- [ ] Implementar sistema de XP
- [ ] Criar tabela de níveis
- [ ] Desenvolver sistema de badges
- [ ] Criar interface de progresso

### Semana 5-6: Exercícios Interativos
- [ ] Desenvolver 5 tipos de exercícios
- [ ] Criar banco de dados de exercícios
- [ ] Implementar sistema de correção
- [ ] Adicionar feedback detalhado

### Semana 7-8: Avaliação e Analytics
- [ ] Criar sistema de avaliação de fluência
- [ ] Implementar métricas detalhadas
- [ ] Desenvolver dashboard analítico
- [ ] Gerar relatórios de progresso

### Semana 9-10: Reconhecimento de Voz
- [ ] Integrar Web Speech API
- [ ] Criar exercícios de pronúncia
- [ ] Implementar análise de áudio
- [ ] Adicionar feedback de pronúncia

### Semana 11-12: Polimento e Testes
- [ ] Testes extensivos
- [ ] Otimização de performance
- [ ] Melhorias de UX
- [ ] Deploy em produção

---

## 💰 Estimativa de Custos

### APIs de IA (mensal, por 1000 usuários ativos)
- **Claude API**: ~$50-150/mês
- **OpenAI GPT-4**: ~$100-300/mês
- **Google Speech-to-Text**: ~$20-50/mês

### Infraestrutura
- **Backend (Render)**: $7-25/mês
- **Database (PostgreSQL)**: $0-25/mês
- **Redis**: $0-10/mês
- **Storage**: $5-15/mês

**Total estimado**: $182-575/mês para 1000 usuários

---

## 🎯 Métricas de Sucesso

1. **Engajamento**
   - Usuários ativos diários > 60%
   - Tempo médio de sessão > 20 minutos
   - Taxa de retorno (D7) > 40%

2. **Aprendizado**
   - Redução de erros > 30% em 30 dias
   - Aumento de fluência > 15 pontos em 30 dias
   - Exercícios completados > 80% taxa de conclusão

3. **Satisfação**
   - NPS (Net Promoter Score) > 50
   - App Store rating > 4.5
   - Taxa de churn < 20%

---

## 🚀 Próximos Passos Imediatos

1. **Decidir qual API de IA usar** (recomendo Claude pela qualidade)
2. **Configurar ambiente de desenvolvimento**
3. **Criar conta nas APIs necessárias**
4. **Começar com um MVP da Fase 1** (IA + Chat básico)
5. **Testar com 10-20 usuários beta**

---

## 📚 Recursos Adicionais

### Documentação
- [Anthropic Claude API](https://docs.anthropic.com)
- [OpenAI API](https://platform.openai.com/docs)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

### Inspiração
- Duolingo (gamificação)
- Babbel (conversação)
- ELSA Speak (pronúncia)
- Cambly (conversação com nativos)

---

## 💡 Ideias Futuras

1. **Modo multiplayer** - prática com outros alunos
2. **Sessões ao vivo** com tutores nativos
3. **Cursos especializados** (Business English, Medical English)
4. **Integração com apps** (WhatsApp, Telegram)
5. **AR/VR** para imersão total
6. **Certificados** reconhecidos internacionalmente

---

**🎉 Pronto para começar! Qual fase você gostaria de implementar primeiro?**
