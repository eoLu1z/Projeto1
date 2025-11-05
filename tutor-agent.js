// ===== LANGUAGE TUTOR AI AGENT =====
// Sistema de ensino de idiomas com IA

class LanguageTutorAgent {
    constructor() {
        this.userData = this.loadUserData();
        this.conversationHistory = [];
        this.corrections = [];
        this.statistics = this.loadStatistics();
        this.currentLesson = null;

        // Banco de conhecimento do agente
        this.knowledge = {
            levels: {
                beginner: {
                    name: "Iniciante (A1-A2)",
                    topics: [
                        "Greetings and introductions",
                        "Numbers and time",
                        "Daily routines",
                        "Family and friends",
                        "Food and drinks",
                        "Shopping and money",
                        "Directions and places"
                    ],
                    grammar: [
                        "Present Simple",
                        "Basic articles (a, an, the)",
                        "Personal pronouns",
                        "Basic questions (What, Where, When)",
                        "Plural forms",
                        "Possessive adjectives"
                    ]
                },
                intermediate: {
                    name: "Intermediário (B1-B2)",
                    topics: [
                        "Travel and tourism",
                        "Work and careers",
                        "Health and fitness",
                        "Technology and media",
                        "Environment and nature",
                        "Culture and entertainment",
                        "Education and learning"
                    ],
                    grammar: [
                        "Past Simple and Past Continuous",
                        "Present Perfect",
                        "Modal verbs (can, could, should, must)",
                        "Conditional sentences (1st and 2nd)",
                        "Passive voice",
                        "Reported speech"
                    ]
                },
                advanced: {
                    name: "Avançado (C1-C2)",
                    topics: [
                        "Politics and society",
                        "Economics and business",
                        "Science and innovation",
                        "Philosophy and ethics",
                        "Advanced academic discussions",
                        "Professional presentations",
                        "Complex negotiations"
                    ],
                    grammar: [
                        "Advanced tenses review",
                        "Subjunctive mood",
                        "Complex conditionals",
                        "Advanced passive structures",
                        "Inversion and emphasis",
                        "Idiomatic expressions"
                    ]
                }
            },

            goals: {
                travel: "Viagem e Turismo",
                work: "Trabalho e Negócios",
                study: "Estudos Acadêmicos",
                conversation: "Conversação Geral",
                exam: "Preparação para Exames"
            },

            // Banco de conversas por contexto
            conversationStarters: {
                beginner: [
                    "Hello! What's your name?",
                    "How are you today?",
                    "What do you like to do in your free time?",
                    "Tell me about your family.",
                    "What's your favorite food?"
                ],
                intermediate: [
                    "What do you do for a living?",
                    "Have you traveled anywhere interesting recently?",
                    "What are your hobbies and interests?",
                    "How do you usually spend your weekends?",
                    "What's the most interesting book you've read lately?"
                ],
                advanced: [
                    "What's your opinion on the impact of technology on society?",
                    "How do you think education will evolve in the next decade?",
                    "What are the biggest challenges facing your profession?",
                    "Could you describe a complex problem you've solved recently?",
                    "What philosophical question interests you the most?"
                ]
            }
        };

        // Padrões de erros comuns (para detecção e correção)
        this.commonErrors = [
            // Subject-verb agreement
            { pattern: /\b(he|she|it)\s+(do|have|go)\b/gi, type: "subject-verb", explanation: "Use 'does', 'has', 'goes' with he/she/it" },
            { pattern: /\b(I|you|we|they)\s+(does|has|goes)\b/gi, type: "subject-verb", explanation: "Use 'do', 'have', 'go' with I/you/we/they" },

            // Article errors
            { pattern: /\ba\s+[aeiou]/gi, type: "article", explanation: "Use 'an' before vowel sounds" },

            // Common word confusions
            { pattern: /\byour\s+(going|coming|leaving)\b/gi, type: "contraction", explanation: "Did you mean 'you're' (you are)?" },
            { pattern: /\bits\s+(good|bad|nice)\b/gi, type: "possessive", explanation: "Use 'it's' (it is) for descriptions" }
        ];
    }

    // Carrega dados do usuário do localStorage
    loadUserData() {
        const data = localStorage.getItem('languageTutorUser');
        return data ? JSON.parse(data) : null;
    }

    // Salva dados do usuário
    saveUserData(data) {
        this.userData = data;
        localStorage.setItem('languageTutorUser', JSON.stringify(data));
    }

    // Carrega estatísticas
    loadStatistics() {
        const stats = localStorage.getItem('languageTutorStats');
        return stats ? JSON.parse(stats) : {
            totalMessages: 0,
            correctionsCount: 0,
            studyDays: 1,
            startDate: new Date().toISOString()
        };
    }

    // Salva estatísticas
    saveStatistics() {
        localStorage.setItem('languageTutorStats', JSON.stringify(this.statistics));
    }

    // Gera plano de estudos personalizado
    generateStudyPlan(userData) {
        const level = this.knowledge.levels[userData.level];
        const goalName = this.knowledge.goals[userData.goal];

        let plan = `
            <h3>Olá, ${userData.name}!</h3>
            <p>Baseado no seu perfil, criei um plano personalizado para você:</p>

            <div style="background: white; padding: 1rem; border-radius: 10px; margin: 1rem 0;">
                <strong>📊 Nível:</strong> ${level.name}<br>
                <strong>🎯 Objetivo:</strong> ${goalName}<br>
                <strong>⏰ Tempo diário:</strong> ${userData.timePerDay} minutos
            </div>

            <h3>📚 Tópicos que vamos trabalhar:</h3>
            <ul>
                ${level.topics.map(topic => `<li>${topic}</li>`).join('')}
            </ul>

            <h3>✍️ Pontos gramaticais:</h3>
            <ul>
                ${level.grammar.map(grammar => `<li>${grammar}</li>`).join('')}
            </ul>

            <h3>📅 Estrutura das aulas:</h3>
            <ul>
                <li><strong>Semana 1-2:</strong> Vocabulário essencial e frases básicas</li>
                <li><strong>Semana 3-4:</strong> Prática de conversação em contextos reais</li>
                <li><strong>Semana 5-6:</strong> Gramática aplicada e exercícios práticos</li>
                <li><strong>Semana 7-8:</strong> Revisão e conversação avançada</li>
            </ul>

            <h3>💡 Dicas para o sucesso:</h3>
            <ul>
                <li>Pratique todos os dias, mesmo que por pouco tempo</li>
                <li>Não tenha medo de errar - é assim que você aprende!</li>
                <li>Tente pensar em inglês durante as conversas</li>
                <li>Revise as correções que receber</li>
                <li>Seja paciente com seu progresso</li>
            </ul>
        `;

        return plan;
    }

    // Inicia uma conversa baseada no nível do usuário
    startConversation() {
        const level = this.userData.level;
        const starters = this.knowledge.conversationStarters[level];
        const randomStarter = starters[Math.floor(Math.random() * starters.length)];

        return {
            message: randomStarter,
            context: "greeting"
        };
    }

    // Analisa a mensagem do usuário e detecta erros
    analyzeMessage(message) {
        const errors = [];
        const suggestions = [];

        // Verifica erros comuns
        this.commonErrors.forEach(errorPattern => {
            const matches = message.match(errorPattern.pattern);
            if (matches) {
                errors.push({
                    type: errorPattern.type,
                    text: matches[0],
                    explanation: errorPattern.explanation
                });
            }
        });

        // Análise de complexidade
        const words = message.split(/\s+/).length;
        const sentences = message.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
        const avgWordsPerSentence = words / Math.max(sentences, 1);

        // Sugestões baseadas no nível
        if (this.userData.level === 'beginner' && avgWordsPerSentence < 5) {
            suggestions.push("Try to make longer sentences to improve your fluency!");
        }

        if (this.userData.level === 'intermediate' && message.split(/[,;]/).length < 2 && words > 15) {
            suggestions.push("Consider using commas or conjunctions to make your sentences clearer.");
        }

        return {
            errors,
            suggestions,
            wordCount: words,
            complexity: avgWordsPerSentence
        };
    }

    // Gera resposta da IA baseada na mensagem do usuário
    generateResponse(userMessage, analysis) {
        const level = this.userData.level;
        const goal = this.userData.goal;

        // Contextualiza a resposta baseada no histórico
        const conversationLength = this.conversationHistory.length;

        // Resposta base
        let response = "";

        // Se houver erros, começa com correções
        if (analysis.errors.length > 0) {
            response += this.generateCorrection(userMessage, analysis.errors[0]);
            response += "\n\n";
        }

        // Gera resposta contextual
        if (conversationLength === 0) {
            response += this.generateGreetingResponse(userMessage);
        } else if (conversationLength < 5) {
            response += this.generateEarlyConversationResponse(userMessage);
        } else {
            response += this.generateDeepConversationResponse(userMessage);
        }

        // Adiciona pergunta para manter a conversa
        response += "\n\n" + this.generateFollowUpQuestion(userMessage, level);

        // Adiciona sugestão se houver
        if (analysis.suggestions.length > 0) {
            response += "\n\n💡 " + analysis.suggestions[0];
        }

        return response;
    }

    // Gera correção formatada
    generateCorrection(original, error) {
        let correction = `I noticed a small mistake: "${error.text}"\n\n`;
        correction += `✏️ ${error.explanation}`;
        return correction;
    }

    // Respostas para cumprimentos iniciais
    generateGreetingResponse(message) {
        const greetings = [
            "Nice to meet you! I'm your English tutor, and I'm here to help you improve your conversation skills.",
            "Great to connect with you! Let's start our English practice together.",
            "Hello! I'm excited to be your language partner. Let's have an interesting conversation!"
        ];

        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    // Respostas para início de conversa
    generateEarlyConversationResponse(message) {
        const responses = [
            "That's interesting! Tell me more about that.",
            "I see. That sounds nice!",
            "Great! I'd love to hear more details.",
            "Wonderful! That's a good topic to discuss.",
            "Interesting perspective!"
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Respostas para conversas mais profundas
    generateDeepConversationResponse(message) {
        const level = this.userData.level;

        if (level === 'beginner') {
            return "You're doing great! Your English is improving.";
        } else if (level === 'intermediate') {
            return "Excellent! Your vocabulary is expanding nicely. Keep up the good work!";
        } else {
            return "Impressive! Your command of English is quite sophisticated. Let's explore this topic further.";
        }
    }

    // Gera pergunta de acompanhamento
    generateFollowUpQuestion(userMessage, level) {
        const questions = {
            beginner: [
                "What about you? Do you like it?",
                "Can you tell me more?",
                "What do you think?",
                "Do you do this often?",
                "Is it fun?"
            ],
            intermediate: [
                "How long have you been interested in this?",
                "What made you choose that?",
                "Could you explain why you think that?",
                "What are the pros and cons?",
                "How does that compare to other options?"
            ],
            advanced: [
                "What implications does that have?",
                "How would you analyze the underlying factors?",
                "What alternative perspectives exist on this matter?",
                "How might this evolve in the future?",
                "What are the broader societal implications?"
            ]
        };

        const levelQuestions = questions[level];
        return levelQuestions[Math.floor(Math.random() * levelQuestions.length)];
    }

    // Atualiza estatísticas
    updateStatistics(hadError) {
        this.statistics.totalMessages++;
        if (hadError) {
            this.statistics.correctionsCount++;
        }
        this.saveStatistics();
    }
}

// ===== INTERFACE FUNCTIONS =====
let tutorAgent = new LanguageTutorAgent();

// Navegação entre seções
function showSection(sectionId) {
    document.querySelectorAll('main > section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');
}

// Inicia o processo de aprendizado
function startLearning() {
    if (tutorAgent.userData) {
        // Usuário já tem dados, vai direto para o chat
        showChat();
    } else {
        // Nova avaliação
        showSection('assessment');
    }
}

// Processa o formulário de avaliação
document.addEventListener('DOMContentLoaded', () => {
    const assessmentForm = document.getElementById('assessmentForm');

    if (assessmentForm) {
        assessmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const userData = {
                name: document.getElementById('userName').value,
                level: document.getElementById('userLevel').value,
                goal: document.getElementById('userGoal').value,
                timePerDay: document.getElementById('userTime').value
            };

            tutorAgent.saveUserData(userData);

            // Gera e mostra o plano
            const studyPlan = tutorAgent.generateStudyPlan(userData);
            document.getElementById('studyPlan').innerHTML = studyPlan;

            showSection('plano');
        });
    }

    // Configura tecla Enter para enviar mensagem
    const userInput = document.getElementById('userInput');
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    // Atualiza estatísticas na página de progresso
    updateProgressDisplay();

    // Menu hamburguer
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
});

// Mostra a seção do plano
function showPlan() {
    if (!tutorAgent.userData) {
        alert('Complete a avaliação inicial primeiro!');
        showSection('assessment');
        return;
    }

    const studyPlan = tutorAgent.generateStudyPlan(tutorAgent.userData);
    document.getElementById('studyPlan').innerHTML = studyPlan;
    showSection('plano');
}

// Mostra a seção do chat
function showChat() {
    if (!tutorAgent.userData) {
        alert('Complete a avaliação inicial primeiro!');
        showSection('assessment');
        return;
    }

    showSection('chat');

    // Inicia conversa se for a primeira vez
    if (tutorAgent.conversationHistory.length === 0) {
        const greeting = tutorAgent.startConversation();
        addMessageToChat('ai', greeting.message, false);
    }
}

// Adiciona mensagem ao chat
function addMessageToChat(sender, message, isCorrection = false) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    if (isCorrection) {
        messageDiv.classList.add('correction');
    }

    const senderName = sender === 'user' ? tutorAgent.userData.name : 'AI Tutor';

    messageDiv.innerHTML = `
        <div class="message-sender">${senderName}</div>
        <div class="message-content">${message.replace(/\n/g, '<br>')}</div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Envia mensagem do usuário
function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();

    if (!message) return;

    // Adiciona mensagem do usuário ao chat
    addMessageToChat('user', message);

    // Analisa a mensagem
    const analysis = tutorAgent.analyzeMessage(message);

    // Gera resposta da IA
    const response = tutorAgent.generateResponse(message, analysis);

    // Adiciona resposta ao chat (com delay para parecer mais natural)
    setTimeout(() => {
        const hasErrors = analysis.errors.length > 0;
        addMessageToChat('ai', response, hasErrors);

        // Salva a correção se houver erro
        if (hasErrors) {
            tutorAgent.corrections.push({
                original: message,
                error: analysis.errors[0],
                timestamp: new Date().toISOString()
            });
        }

        // Atualiza histórico
        tutorAgent.conversationHistory.push({
            user: message,
            ai: response,
            timestamp: new Date().toISOString()
        });

        // Atualiza estatísticas
        tutorAgent.updateStatistics(hasErrors);
        updateProgressDisplay();
    }, 1000);

    // Limpa input
    userInput.value = '';
}

// Reseta o chat
function resetChat() {
    if (confirm('Deseja iniciar uma nova conversa? O histórico atual será perdido.')) {
        tutorAgent.conversationHistory = [];
        document.getElementById('chatMessages').innerHTML = '';

        const greeting = tutorAgent.startConversation();
        addMessageToChat('ai', greeting.message, false);
    }
}

// Atualiza display de progresso
function updateProgressDisplay() {
    document.getElementById('totalMessages').textContent = tutorAgent.statistics.totalMessages;
    document.getElementById('correctionsCount').textContent = tutorAgent.statistics.correctionsCount;
    document.getElementById('studyDays').textContent = tutorAgent.statistics.studyDays;

    if (tutorAgent.userData) {
        const levelName = tutorAgent.knowledge.levels[tutorAgent.userData.level].name;
        document.getElementById('currentLevel').textContent = levelName;
    }

    // Atualiza lista de correções recentes
    const correctionsList = document.getElementById('correctionsList');
    if (correctionsList) {
        if (tutorAgent.corrections.length === 0) {
            correctionsList.innerHTML = '<p>Nenhuma correção ainda. Continue praticando!</p>';
        } else {
            correctionsList.innerHTML = tutorAgent.corrections
                .slice(-10)
                .reverse()
                .map(correction => `
                    <div class="correction-item">
                        <p><span class="wrong">${correction.original}</span></p>
                        <p>✏️ ${correction.error.explanation}</p>
                    </div>
                `).join('');
        }
    }
}

// Mostra seção de progresso
function showProgress() {
    showSection('progresso');
    updateProgressDisplay();
}

// Adiciona navegação aos links do menu
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const sectionId = href.substring(1);

                if (sectionId === 'chat') {
                    showChat();
                } else if (sectionId === 'plano') {
                    showPlan();
                } else if (sectionId === 'progresso') {
                    showProgress();
                }

                // Fecha menu mobile
                document.querySelector('.nav-menu').classList.remove('active');
            }
        });
    });
});
