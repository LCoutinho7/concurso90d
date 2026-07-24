import {
  StatItem,
  ContestTarget,
  ModuleItem,
  ComparisonRow,
  TestimonialItem,
  TimelinePhase,
  FaqItem,
  PracticeQuestion
} from '../types';

export const HERO_STATS: StatItem[] = [
  {
    id: 'alunos',
    value: 14580,
    suffix: '+',
    label: 'Alunos Aprovados',
    sublabel: 'Em concursos federais, estaduais e municipais'
  },
  {
    id: 'taxa',
    value: 98.4,
    suffix: '%',
    decimals: 1,
    label: 'Taxa de Retenção Ativa',
    sublabel: 'Aumento na fixação de conteúdo em 90 dias'
  },
  {
    id: 'dias',
    value: 90,
    suffix: ' Dias',
    label: 'Cronograma Direcionado',
    sublabel: 'Do edital à nomeação sem perda de tempo'
  },
  {
    id: 'nota',
    value: 4.9,
    suffix: '/5.0',
    decimals: 1,
    label: 'Avaliação Média',
    sublabel: 'Mais de 3.200 avaliações verificadas'
  }
];

export const CONTEST_TARGETS: ContestTarget[] = [
  {
    id: 'pf',
    name: 'Polícia Federal (Agente / Escrivão)',
    organ: 'Polícia Federal',
    salary: 'R$ 13.600 - R$ 25.800',
    subjects: ['Português', 'RLM', 'Informática', 'Direito Constitucional', 'Direito Administrativo', 'Contabilidade'],
    recommendedHoursPerDay: 4
  },
  {
    id: 'tjsp',
    name: 'Tribunal de Justiça (Escrevente)',
    organ: 'TJ-SP / TJ-RJ / TJ-MG',
    salary: 'R$ 6.200 - R$ 9.800',
    subjects: ['Língua Portuguesa', 'Direito Penal', 'Direito Processual', 'Normas da Corregedoria', 'Matemática & RLM'],
    recommendedHoursPerDay: 3
  },
  {
    id: 'receita',
    name: 'Receita Federal (Auditor / Analista)',
    organ: 'Ministério da Fazenda',
    salary: 'R$ 12.100 - R$ 22.900',
    subjects: ['Direito Tributário', 'Contabilidade Geral', 'Auditoria', 'Legislação Aduaneira', 'Raciocínio Crítico'],
    recommendedHoursPerDay: 5
  },
  {
    id: 'inss',
    name: 'INSS (Técnico do Seguro Social)',
    organ: 'INSS',
    salary: 'R$ 6.500 - R$ 8.900',
    subjects: ['Direito Previdenciário', 'Português', 'Raciocínio Lógico', 'Ética no Serviço Público', 'Informática'],
    recommendedHoursPerDay: 3
  },
  {
    id: 'bb',
    name: 'Banco do Brasil / Caixa Econômica',
    organ: 'Bancos Públicos',
    salary: 'R$ 5.800 - R$ 8.500 + Benefícios',
    subjects: ['Conhecimentos Bancários', 'Atendimento e Vendas', 'Informática & TI', 'Língua Portuguesa', 'Matemática Financeira'],
    recommendedHoursPerDay: 2.5
  }
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    phaseNumber: 1,
    title: 'Fase 1: Diagnóstico e Mapeamento de Edital',
    daysRange: 'Dias 01 a 20',
    description: 'Filtragem cirúrgica das matérias com maior peso estatístico e identificação dos seus pontos cegos de estudo.',
    milestones: [
      'Análise de relevância por banca (Cespe/Cebraspe, Vunesp, FGV)',
      'Instalação da planilha inteligente de estudo espaçado',
      'Primeiro simulado diagnóstico para benchmarking'
    ],
    activeMethod: 'Engenharia Reversa de Questões'
  },
  {
    phaseNumber: 2,
    title: 'Fase 2: Estudo Ativo e Ancoragem Cognitiva',
    daysRange: 'Dias 21 a 60',
    description: 'Eliminação da leitura passiva. Aplicação diária do ciclo de Flashcards de Repetição Espaçada e Resumos Esqueléticos.',
    milestones: [
      'Blocos de estudo de 50min com interleaved practice',
      'Construção automatizada do Caderno de Erros',
      'Consolidação de 80% das jurisprudências e leis secas'
    ],
    activeMethod: 'Repetição Espaçada Dinâmica (Spaced Repetition)'
  },
  {
    phaseNumber: 3,
    title: 'Fase 3: Simulados de Elite e Ajuste Fino',
    daysRange: 'Dias 61 a 90',
    description: 'Treinamento de condições reais de prova, gestão de tempo, controle de ansiedade e blindagem da pontuação.',
    milestones: [
      'Simulados inéditos semanais com gabarito comentado',
      'Otimização do tempo de resolução por questão (< 2.5 min)',
      'Revisão acelerada do Caderno de Erros'
    ],
    activeMethod: 'Simulação Tática sob Pressão'
  }
];

export const MODULES_LIST: ModuleItem[] = [
  {
    id: 1,
    title: 'Módulo 01: O Início da Virada (Mindset e Diagnóstico)',
    duration: '3h 15min',
    lessonsCount: 6,
    description: 'Como desconstruir hábitos ineficientes e configurar sua rotina de 90 dias com foco em alta performance.',
    highlights: ['Diagnóstico de perfil de aprendizagem', 'Definição do ambiente blindado', 'Instalação das ferramentas digitais'],
    icon: 'Brain'
  },
  {
    id: 2,
    title: 'Módulo 02: Engenharia Reversa de Editais',
    duration: '4h 45min',
    lessonsCount: 8,
    description: 'Aprenda a ler o edital como a banca organizadora lê e foque apenas no 20% do conteúdo que gera 80% da nota.',
    highlights: ['Matriz de prioridade Pareto 80/20', 'Tabela comparativa FGV vs Cebraspe vs Vunesp', 'Filtro de pegadinhas históricas'],
    icon: 'Target'
  },
  {
    id: 3,
    title: 'Módulo 03: Técnica de Estudo Ativo e Ancoragem',
    duration: '5h 30min',
    lessonsCount: 10,
    description: 'Acelere sua memória sem precisar ler o mesmo capítulo cinco vezes. Chega de esquecer o que estudou semana passada.',
    highlights: ['Como criar Flashcards de alto impacto', 'Técnica Feynman para leis secas complexas', 'Caderno de Erros Inteligente'],
    icon: 'Zap'
  },
  {
    id: 4,
    title: 'Módulo 04: Otimização do Tempo & Cronograma 90D',
    duration: '4h 10min',
    lessonsCount: 7,
    description: 'Como montar e ajustar seu ciclo de estudo semanal mesmo trabalhando 8h por dia ou cuidando da família.',
    highlights: ['Ciclos de estudo flexíveis', 'Gestão de Imprevistos e Recuperação de horas', 'Estudo no celular (micro-blocos)'],
    icon: 'Clock'
  },
  {
    id: 5,
    title: 'Módulo 05: Simulados Táticos & Psicologia de Prova',
    duration: '3h 50min',
    lessonsCount: 6,
    description: 'Domine a arte de fazer prova, controle a ansiedade, administre o tempo do cartão-resposta e evite chutes desastrosos.',
    highlights: ['Estratégia de 3 rodadas na folha de resposta', 'Gatilhos para zerar ansiedade pré-prova', 'Análise pós-simulado cirúrgica'],
    icon: 'Trophy'
  }
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Método de Leitura',
    traditional: 'Leitura passiva de PDFs de 300 páginas e videoaulas de 2 horas',
    traditionalBad: true,
    concurso90D: 'Estudo ativo orientado a questões e resumos esqueléticos',
    concurso90DGood: true
  },
  {
    feature: 'Retenção de Longo Prazo',
    traditional: 'Esquece 70% da matéria em 48h (Curva do Esquecimento)',
    traditionalBad: true,
    concurso90D: 'Algoritmo de Repetição Espaçada com alarme automático de revisão',
    concurso90DGood: true
  },
  {
    feature: 'Organização do Tempo',
    traditional: 'Grade fixa rígida que gera culpa quando você perde 1 dia',
    traditionalBad: true,
    concurso90D: 'Ciclos de estudo dinâmicos ajustados à sua rotina diária real',
    concurso90DGood: true
  },
  {
    feature: 'Resolução de Questões',
    traditional: 'Resolve questões aleatórias no final da preparação',
    traditionalBad: true,
    concurso90D: 'Engenharia Reversa desde o Dia 1 com métricas de desempenho',
    concurso90DGood: true
  },
  {
    feature: 'Preparo Psicológico',
    traditional: 'Sensação constante de estar atrasado e esgotado',
    traditionalBad: true,
    concurso90D: 'Acompanhamento por metas claras com sensação diária de progresso',
    concurso90DGood: true
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Carla Mendonça',
    role: 'Aprovada em 1º Lugar - TJ-SP',
    contest: 'Escrevente Técnico Judiciário',
    placedRank: '1º Lugar Geral',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    quote: 'Eu estudava há 2 anos com PDFs gigantes e não saía dos 65% nos simulados. Em 60 dias de Concurso90D, apliquei o Estudo Ativo e passei em primeiro lugar no TJ-SP!',
    studyTimeMonths: 3,
    verified: true
  },
  {
    id: '2',
    name: 'Rodrigo Vasconcelos',
    role: 'Aprovado - Polícia Federal',
    contest: 'Agente de Polícia Federal',
    placedRank: '14º Lugar',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    quote: 'Eu trabalhava 8 horas por dia e tinha apenas 3h para estudar à noite. O cronograma dinâmico de 90 dias salvou minha vida. Fui aprovado sem precisar largar meu emprego.',
    studyTimeMonths: 3,
    verified: true
  },
  {
    id: '3',
    name: 'Juliana Alencar',
    role: 'Aprovada - Técnico INSS',
    contest: 'Técnico do Seguro Social',
    placedRank: '3º Lugar Regional',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    quote: 'O caderno de erros automatizado e o sistema de flashcards mudaram totalmente meu rendimento em Direito Previdenciário. Errava 8 de 10 questões, passei a gabaritar!',
    studyTimeMonths: 3,
    verified: true
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'E se eu tiver poucas horas por dia para estudar?',
    answer: 'O método foi desenhado especificamente para pessoas que trabalham, estudam ou têm rotina corrida. O plano de 90 dias adapta-se a rotinas de 2h a 6h diárias, focando exclusivamente no conteúdo com maior taxa de cobrança histórica.'
  },
  {
    id: 'faq2',
    question: 'Serve para quem está começando do zero em concursos?',
    answer: 'Com certeza! O Módulo 1 ensina desde o mapeamento de edital e criação da base teórica até as técnicas de memorização acelerada. Você não precisa ter bagagem prévia.'
  },
  {
    id: 'faq3',
    question: 'Como funciona a Garantia Incondicional de 7 Dias?',
    answer: 'Você entra na plataforma, testa o método, baixa as planilhas e assiste às aulas. Se por qualquer motivo achar que não é para você, basta enviar um único e-mail e devolvemos 100% do seu investimento sem perguntas.'
  },
  {
    id: 'faq4',
    question: 'Terei acesso imediato após o pagamento?',
    answer: 'Sim! Assim que seu pagamento for confirmado (Pix libera na hora), você recebe os dados de acesso no seu e-mail para começar no mesmo minuto.'
  },
  {
    id: 'faq5',
    question: 'Por quanto tempo terei acesso ao curso e às ferramentas?',
    answer: 'O seu acesso é vitalício para a turma atual, incluindo todas as atualizações de conteúdo de editais para os próximos 12 meses sem custo adicional.'
  }
];

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q1',
    contest: 'Polícia Federal',
    subject: 'Direito Constitucional',
    questionText: 'Acerca dos direitos e garantias fundamentais previstos na CF/88, assinale a alternativa CORRETA:',
    options: [
      'A) Nenhum brasileiro pode ser extraditado, salvo o naturalizado, em caso de crime comum praticado antes da naturalização.',
      'B) O direito à propriedade é absoluto e não pode sofrer limitações perante o interesse público.',
      'C) As obrigações decorrentes de condenação criminal podem ser estendidas aos sucessores e contra eles executadas até o limite do valor do patrimônio transferido.',
      'D) A casa é asilo inviolável do indivíduo, não podendo nela penetrar ninguém sem consentimento do morador em qualquer hipótese.'
    ],
    correctOptionIndex: 2,
    explanation: 'Correta a alternativa C (Art. 5º, XLV, CF/88). A pena não passará da pessoa do condenado, mas a obrigação de reparar o dano e a decretação do perdimento de bens podem ser estendidas aos sucessores.'
  },
  {
    id: 'q2',
    contest: 'TJ-SP',
    subject: 'Língua Portuguesa',
    questionText: 'Indique a alternativa em que a regência verbal e a crase estão empregadas em perfeita conformidade com a norma-padrão:',
    options: [
      'A) Chegamos a cidade dispostos à assistir o espetáculo.',
      'B) O candidato aspirava a uma vaga e obedecia às regras do edital.',
      'C) Ele preferiu estudar do que ir à festa de aniversário.',
      'D) Visamos a aprovação à partir do primeiro simulado.'
    ],
    correctOptionIndex: 1,
    explanation: 'Correta B. O verbo "aspirar" no sentido de desejar exige preposição "a" (aspirava a uma vaga) e "obedecer" exige preposição "a" formando crase diante do plural feminino "às regras".'
  },
  {
    id: 'q3',
    contest: 'INSS',
    subject: 'Direito Previdenciário',
    questionText: 'No tocante aos princípios da Seguridade Social expressos na Constituição Federal de 1988, é correto afirmar:',
    options: [
      'A) A universalidade do cobertura e do atendimento vincula-se exclusivamente aos trabalhadores com carteira assinada.',
      'B) A irredutibilidade do valor dos benefícios garante a manutenção do valor nominal dos proventos.',
      'C) A diversidade da base de financiamento visa assegurar a estabilidade financeira e atuarial do sistema.',
      'D) A eqüidade na forma de participação no custeio impõe alíquotas idênticas para todas as empresas.'
    ],
    correctOptionIndex: 2,
    explanation: 'Correta C. A diversidade da base de financiamento (Art. 194, parágrafo único, VI) garante maior sustentabilidade ao orçamento da Seguridade Social.'
  }
];
