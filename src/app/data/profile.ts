/**
 * FONTE ÚNICA DE CONTEÚDO DO PORTFÓLIO
 *
 * Todo o texto do site sai daqui. Para atualizar o portfólio você só mexe
 * neste arquivo, sem tocar em componente nenhum.
 *
 * Conteúdo extraído do currículo em /public/curriculo-eleazar-nascimento.pdf
 * (exportação do LinkedIn). Os itens marcados com `// TODO:` são os que ainda
 * dependem de informação sua.
 */

// ---------------------------------------------------------------------------
// Tipos
// ---------------------------------------------------------------------------

export type Social = {
  label: string
  /** Texto exibido na tela (sem https:// para ficar mais limpo) */
  display: string
  href: string
  /** Nome do ícone lucide-react usado no mapa de ícones da UI */
  icon: 'Github' | 'Mail' | 'Linkedin' | 'PhoneCall' | 'MapPin'
}

export type Experience = {
  role: string
  company: string
  /** O que a empresa faz / contexto da atuação */
  companyDescription?: string
  /** Ex.: "out 2025" */
  start: string
  /** Ex.: "atual" */
  end: string
  /** Duração como aparece no LinkedIn, ex.: "10 meses" */
  duration?: string
  location?: string
  /** 2 a 4 bullets focados em resultado, não em tarefa */
  highlights: string[]
  stack: string[]
  /** Exclui experiências pré-desenvolvimento da visualização enxuta do currículo */
  excludeFromResume?: boolean
}

export type SkillGroup = {
  title: string
  description: string
  icon: 'Code2' | 'Palette' | 'Boxes' | 'Server' | 'TestTube2' | 'Wrench'
  skills: string[]
}

export type Service = {
  title: string
  description: string
  icon:
    | 'LayoutDashboard'
    | 'Boxes'
    | 'GitBranch'
    | 'Gauge'
    | 'Plug'
    | 'TestTube2'
  /** O que o cliente recebe na prática */
  deliverables: string[]
}

export type Project = {
  slug: string
  name: string
  /** Uma linha: qual problema resolve */
  tagline: string
  description: string
  image: string
  /** Usadas também como filtro na seção de projetos */
  tech: string[]
  repo?: string
  demo?: string
  /** Destaca o projeto em card maior */
  featured?: boolean
  year?: string
  /** Quando preenchido, o projeto ganha uma seção de estudo de caso na home */
  caseStudy?: CaseStudy
}

/**
 * Estudo de caso de um projeto: problema, decisões de arquitetura com
 * trade-offs, desafios técnicos e métricas. A estrutura segue o formato do
 * README do repositório para facilitar manter os dois em sincronia.
 */
export type CaseStudy = {
  /** Rótulo pequeno acima do título */
  eyebrow: string
  title: string
  /** Subtítulo do topo da página, uma linha */
  subtitle: string
  /** Um parágrafo de contexto (seção "Visão geral") */
  intro: string
  /** Ficha técnica exibida no topo: papel, entrega, período, stack */
  facts: { label: string; value: string }[]
  problem: {
    title: string
    description: string
    /** Os pontos que tornam o problema difícil */
    points: string[]
  }
  /** Decisões de arquitetura, sempre com os dois lados da moeda */
  decisions: {
    /** Ex.: "Vite (SPA) em vez de Next.js (SSR/SSG)" */
    choice: string
    why: string
    pros: string[]
    cons: string[]
  }[]
  /** Problemas reais enfrentados durante a implementação */
  challenges: {
    title: string
    challenge: string
    solution: string
  }[]
  /** Seção opcional dedicada à Landing Page e estratégia de produto/conversão */
  landingPage?: {
    title: string
    subtitle: string
    url: string
    description: string
    highlights: {
      title: string
      description: string
    }[]
  }
  /** Seção opcional destacando evolução arquitetural ou backend em uma branch dedicada */
  repositoryBranch?: {
    name: string
    url: string
    buttonLabel: string
    title: string
    subtitle: string
    description: string
    highlights: {
      title: string
      description: string
    }[]
  }
  metrics?: {
    /** Título do bloco, ex.: "Metas de performance" */
    title: string
    /** Deixa claro se os números são medidos ou alvo */
    note?: string
    items: { label: string; value: string; detail?: string }[]
  }
}

export type Education = {
  course: string
  institution: string
  period: string
  /** Curso em andamento */
  ongoing?: boolean
}

export type ProfileInfo = {
  name: string
  fullName: string
  role: string
  seniority: string
  location: string
  availability: string
  photo: string
  resume: string
  headline: string
  summary: string
}

export type AboutInfo = {
  title: string
  subtitle: string
  paragraphs: string[]
  stats: { value: string; label: string }[]
  values: string[]
}

export type LanguageItem = {
  name: string
  level: string
}

export type PortfolioData = {
  profile: ProfileInfo
  about: AboutInfo
  experiences: Experience[]
  education: Education[]
  certifications: string[]
  languages: LanguageItem[]
  skillGroups: SkillGroup[]
  services: Service[]
  projects: Project[]
  socials: Social[]
}

// ---------------------------------------------------------------------------
// Perfil
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Eleazar Nascimento',
  fullName: 'Eleazar da Silva Nascimento',
  role: 'Desenvolvedor de Software Front-end',
  seniority: 'React · Next.js · TypeScript · Clean Architecture',
  location: 'Cariacica, ES · Brasil',
  availability: 'Aberto a novas oportunidades',
  photo: '/images/image.png',
  resume: '/cv-eleazar-da-silva-nascimento-2.pdf',
  headline:
    'Construo interfaces escaláveis e de alta performance no ecossistema React.',
  summary:
    'Desenvolvedor Front-end com mais de 6 anos de experiência em React, TypeScript, Next.js e JavaScript, especializado na construção de interfaces escaláveis e de alta performance. Aplico Clean Architecture para desenvolver soluções sustentáveis e manuteníveis, conectando qualidade técnica às necessidades e aos resultados do negócio.',
}

// ---------------------------------------------------------------------------
// Sobre
// ---------------------------------------------------------------------------

export const about = {
  title: 'Sobre mim',
  subtitle: 'Minha trajetória, do suporte de TI à engenharia de front-end',
  /** Cada item é um parágrafo */
  paragraphs: [
    'Minha história com tecnologia começou de baixo: entrei como menor aprendiz e depois auxiliar de TI numa indústria, resolvendo problemas de infraestrutura e suporte. Foi ali que descobri que queria construir software, não só mantê-lo funcionando.',
    'Desde 2020 atuo como desenvolvedor front-end, passando por governo (SEFAZ-ES), venture builder, produtos de RH e, mais recentemente, sistemas de gestão financeira. Nesse caminho me especializei no ecossistema React e em Clean Architecture, S.O.L.I.D e Design Patterns aplicados ao front-end.',
    'O que me move é código que continua fácil de mudar depois de um ano. Boa parte do meu trabalho envolveu justamente isso: refatorar estruturas existentes, migrar sistemas legados para novas bases e criar design systems que evitam retrabalho entre telas.',
    'Hoje sigo estudando arquitetura e inteligência artificial aplicada — comecei uma pós-graduação em Engenharia de IA Aplicada para levar isso para dentro dos produtos que construo.',
  ],
  /** Números que aparecem em destaque */
  stats: [
    { value: '6', label: 'anos em desenvolvimento front-end' },
    { value: '2020', label: 'construindo com React desde' },
    { value: '6', label: 'empresas e produtos no currículo' },
  ],
  /** Como você trabalha — vira uma lista de checks */
  values: [
    'Clean Architecture, S.O.L.I.D e Design Patterns aplicados no front-end',
    'Refatoração contínua guiada pelos princípios de Martin Fowler',
    'Componentes reutilizáveis e design system em vez de tela por tela',
    'Testes unitários com Jest para mudar o código sem medo',
    'Decisões técnicas conectadas ao resultado de negócio',
  ],
}

// ---------------------------------------------------------------------------
// Experiência profissional (timeline da seção Sobre)
// ---------------------------------------------------------------------------

export const experiences: Experience[] = [
  {
    role: 'Frontend Engineer',
    company: 'Hub Crédito',
    companyDescription:
      'Empresa do setor financeiro, com atuação em sistemas de gestão financeira, motores de crédito e soluções comerciais.',
    start: 'out 2025',
    end: 'jul 2026',
    duration: '10 meses',
    location: 'Vila Velha, ES',
    highlights: [
      'Desenvolvo e modernizo sistemas de gestão financeira com React, Next.js e TypeScript, conduzindo a migração de aplicações legadas para novas soluções.',
      'Estruturo aplicações com Clean Architecture, princípios SOLID e Design Patterns, melhorando a separação de responsabilidades e a manutenibilidade do código.',
      'Desenvolvo painéis para o motor de crédito, organizando informações operacionais para facilitar o acompanhamento das atividades financeiras.',
      'Refatoro o painel de vendas, reorganizando a base de código e tornando a evolução de novas funcionalidades mais eficiente.',
      'Implemento testes unitários para aumentar a confiabilidade das alterações e reduzir riscos de regressão.',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Clean Architecture',
      'SOLID',
      'Testes unitários',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'UseRH',
    companyDescription:
      'Produtos digitais para Recursos Humanos: painel administrativo, rede social profissional e soluções de auditoria de folha de pagamento.',
    start: 'jan 2023',
    end: 'set 2025',
    duration: '2 anos 9 meses',
    highlights: [
      'Desenvolvi funcionalidades para um painel administrativo de RH com React, TypeScript, React Hooks, Next.js e CSS, apoiando a digitalização dos processos de gestão de pessoas.',
      'Contribuí para a construção de uma rede social voltada ao setor de RH, criando novas experiências para os usuários da plataforma.',
      'Desenvolvi funcionalidades para projetos de auditoria de folha de pagamento, apoiando a análise e a conferência de informações salariais.',
      'Refatorei diversos projetos internos aplicando os princípios de refatoração de Martin Fowler, tornando o código mais legível, limpo e sustentável.',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'React Hooks',
      'CSS',
      'Refatoração',
    ],
  },
  {
    role: 'Fullstack Developer',
    company: 'Mesh Automação e Sistemas',
    companyDescription:
      'Empresa de automação e sistemas. Desenvolvi uma solução fullstack para gestão de recursos de irrigação conectados a Arduinos.',
    start: 'fev 2023',
    end: 'mai 2023',
    duration: '4 meses',
    location: 'Espírito Santo, Brasil',
    highlights: [
      'Desenvolvi de ponta a ponta um painel intranet para gestão de recursos de irrigação conectados a Arduinos, centralizando as informações operacionais em uma única interface.',
      'Implementei o frontend com React, Vite, TypeScript e Bootstrap.',
      'Desenvolvi o backend com Node.js, TypeScript, PostgreSQL e Prisma.js, organizando a persistência e o acesso aos dados.',
      'Integrei interface, serviços e banco de dados em uma solução fullstack coesa.',
    ],
    stack: [
      'React',
      'Vite',
      'TypeScript',
      'Node.js',
      'Prisma',
      'PostgreSQL',
      'Bootstrap',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Growth Venture',
    companyDescription:
      'Produtos digitais para vendas, multipropriedades, geração de leads, e-commerce e modelos de assinatura.',
    start: 'jul 2022',
    end: 'out 2022',
    duration: '4 meses',
    highlights: [
      'Implementei um dashboard de funil de vendas, ampliando a visibilidade sobre as etapas do processo comercial.',
      'Refatorei o projeto de multipropriedades com Clean Architecture, Domain-Driven Design e separação de responsabilidades.',
      'Desenvolvi landing pages orientadas à captação de leads e conversão.',
      'Desenvolvi um e-commerce de cosméticos e projetos de assinatura de planos odontológicos e chips internacionais.',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Clean Architecture',
      'DDD',
      'Landing pages',
    ],
  },
  {
    role: 'Desenvolvedor Web Front-end',
    company: '2Share Multipropriedades',
    companyDescription:
      'Soluções digitais para gestão de multipropriedades e acompanhamento de funis de vendas.',
    start: 'out 2020',
    end: 'ago 2022',
    duration: '1 ano 11 meses',
    location: 'Brasil',
    highlights: [
      'Desenvolvi funcionalidades para sistemas de gestão de multipropriedades e funil de vendas com React, Next.js e TypeScript.',
      'Refatorei e reescrevi o painel de multipropriedades, ampliando a componentização e a manutenibilidade do código.',
      'Estruturei a aplicação frontend com Clean Architecture, DDD, React Hooks, Redux e Styled Components.',
      'Implementei testes automatizados com Jest, aumentando a segurança das alterações.',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Redux',
      'Styled Components',
      'Jest',
      'Clean Architecture',
    ],
  },
  {
    role: 'Desenvolvedor',
    company: 'Secretaria de Estado da Fazenda do Espírito Santo (SEFAZ-ES)',
    companyDescription:
      'Órgão público estadual. Atuei no desenvolvimento frontend do projeto de ITCMD, modernizando uma solução voltada aos processos tributários.',
    start: 'jun 2020',
    end: 'out 2020',
    duration: '5 meses',
    location: 'Brasil',
    highlights: [
      'Desenvolvi funcionalidades frontend para o projeto de ITCMD com PHP, Laravel, HTML5, CSS3, Bootstrap e jQuery.',
      'Refatorei o sistema para melhorar a performance e modernizar a experiência visual da aplicação.',
    ],
    stack: ['PHP', 'Laravel', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery'],
  },
  {
    role: 'Auxiliar de TI (antes: estagiário e menor aprendiz)',
    company: 'A Madeira Indústria e Comércio',
    companyDescription:
      'Onde iniciei minha trajetória profissional, do programa de menor aprendiz até funções de TI.',
    start: 'fev 2014',
    end: 'jun 2020',
    duration: '6 anos',
    location: 'Serra, ES',
    highlights: [
      'Suporte, manutenção e infraestrutura de TI na indústria.',
      'Base sólida em resolução de problemas que carrego até hoje no desenvolvimento.',
    ],
    stack: ['Suporte técnico', 'Infraestrutura', 'Windows'],
    excludeFromResume: true,
  },
]

// ---------------------------------------------------------------------------
// Formação e certificações
// ---------------------------------------------------------------------------

export const education: Education[] = [
  {
    course: 'Pós-Graduação em Engenharia de IA Aplicada',
    institution: 'UNIPDS',
    period: 'mar 2026 - mar 2027',
    ongoing: true,
  },
  {
    course: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    institution: 'FAESA',
    period: 'jun 2018 - jul 2021',
  },
  {
    course: 'Laravel Developer',
    institution: 'UpInside Treinamentos',
    period: '2020',
  },
]

export const certifications: string[] = [
  'Scrum Foundation Professional Certificate',
  'React + Redux Course',
  'Certificate of SQL Fundamentals Course',
  'HTML Fundamental Course',
  'NLW Unite - React.js',
]

export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Básico (leitura técnica)' },
]

// ---------------------------------------------------------------------------
// Habilidades
// ---------------------------------------------------------------------------

export const skillGroups: SkillGroup[] = [
  {
    title: 'Front-end',
    description: 'O núcleo do meu trabalho desde 2020',
    icon: 'Code2',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'React Hooks',
      'Redux',
      'React Hook Form',
    ],
  },
  {
    title: 'Interface & Design System',
    description: 'Componentes que escalam entre produtos',
    icon: 'Palette',
    skills: [
      'Design System',
      'Styled Components',
      'Stitches',
      'Radix UI',
      'Tailwind CSS',
      'Bootstrap',
      'HTML5 semântico',
      'CSS3',
    ],
  },
  {
    title: 'Arquitetura & Boas práticas',
    description: 'Código que continua fácil de mudar',
    icon: 'Boxes',
    skills: [
      'Clean Architecture',
      'S.O.L.I.D',
      'Design Patterns',
      'Domain Driven Design',
      'Monorepo (NX)',
      'Refatoração (Martin Fowler)',
    ],
  },
  {
    title: 'Back-end & Dados',
    description: 'Full stack quando o projeto pede',
    icon: 'Server',
    skills: [
      'Node.js',
      'APIs REST',
      'Prisma',
      'PostgreSQL',
      'SQL',
      'PHP / Laravel',
    ],
  },
  {
    title: 'Qualidade',
    description: 'Confiança para entregar sem medo',
    icon: 'TestTube2',
    skills: ['Jest', 'Testes unitários', 'Code review', 'ESLint', 'Prettier'],
  },
  {
    title: 'Processos & Ferramentas',
    description: 'Do commit ao deploy, em time',
    icon: 'Wrench',
    skills: ['Git / GitHub', 'Vite', 'Scrum', 'Metodologias ágeis', 'Figma'],
  },
]

// ---------------------------------------------------------------------------
// Serviços
// ---------------------------------------------------------------------------

export const services: Service[] = [
  {
    title: 'Interfaces em React & Next.js',
    description:
      'Telas e fluxos completos a partir do layout, com atenção a performance e usabilidade.',
    icon: 'LayoutDashboard',
    deliverables: [
      'Aplicação em React ou Next.js (SSR/SSG)',
      'Layout responsivo fiel ao Figma',
      'Deploy configurado e projeto no ar',
    ],
  },
  {
    title: 'Painéis e sistemas de gestão',
    description:
      'Dashboards administrativos com tabelas, filtros, permissões e formulários complexos.',
    icon: 'Gauge',
    deliverables: [
      'Autenticação e controle de acesso por perfil',
      'Tabelas com filtros, ordenação e exportação',
      'Formulários validados com React Hook Form',
    ],
  },
  {
    title: 'Design System e componentes',
    description:
      'Biblioteca de componentes reutilizáveis para parar de reconstruir a mesma tela.',
    icon: 'Boxes',
    deliverables: [
      'Componentes acessíveis com Radix UI ou NextUI',
      'Tokens de tema e documentação de uso',
      'Monorepo pronto para compartilhar entre apps',
    ],
  },
  {
    title: 'Refatoração e migração de legado',
    description:
      'Assumo projetos existentes para reorganizar o código e destravar novas entregas.',
    icon: 'GitBranch',
    deliverables: [
      'Diagnóstico técnico do que existe hoje',
      'Migração gradual para React/Next.js sem parar a operação',
      'Estrutura reorganizada com Clean Architecture',
    ],
  },
  {
    title: 'Integração com APIs',
    description:
      'Conexão do front-end com back-ends REST, serviços externos e Node.js quando necessário.',
    icon: 'Plug',
    deliverables: [
      'Camada de dados isolada e tipada com TypeScript',
      'Tratamento de erros, loading e cache',
      'Endpoints em Node.js quando o back-end não existe ainda',
    ],
  },
  {
    title: 'Testes e qualidade',
    description:
      'Cobertura de testes e padrões de código para o time entregar com segurança.',
    icon: 'TestTube2',
    deliverables: [
      'Testes unitários com Jest nas regras críticas',
      'ESLint e Prettier padronizando o time',
      'Code review e documentação das decisões',
    ],
  },
]

// ---------------------------------------------------------------------------
// Projetos
// ---------------------------------------------------------------------------

/**
 * Para adicionar um projeto novo, copie o bloco abaixo e troque os dados.
 * A lista de filtros da seção é gerada automaticamente a partir de `tech`.
 *
 * {
 *   slug: 'identificador-unico',
 *   name: 'Nome do Projeto',
 *   tagline: 'Uma linha: qual problema resolve',
 *   description: 'O que faz, como foi construído e o que tem de interessante.',
 *   image: '/images/nome-do-print.png',
 *   tech: ['React', 'TypeScript'],
 *   repo: 'https://github.com/...',
 *   demo: 'https://...',
 *   year: '2026',
 * }
 */
export const projects: Project[] = [
  {
    slug: 'medan-spa',
    name: 'Portal Digital de Medan · GovTech SPA',
    tagline:
      'Portal de serviços públicos com View Transitions API, CSS Scroll-Driven Animations, i18n trilíngue e acessibilidade universal',
    description:
      'Single Page Application (SPA) de atendimento digital ao cidadão construída com React 19, TypeScript 6, Vite 8 e Tailwind CSS v4. Reúne descoberta de serviços segmentada por persona (Estudantes, Famílias, Idosos e Empresários), morphing espacial entre cards e modal via View Transitions API (document.startViewTransition), animações de rolagem na thread do compositor (CSS Scroll-Driven Animations com fallback em IntersectionObserver), painel de transparência orçamentária em tempo real, escala tipográfica acessível (A-/A/A+) e suporte trilíngue instantâneo (PT-BR, EN e ID).',
    image: '/images/medan-spa.png',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'View Transitions API',
      'i18n',
      'Accessibility',
    ],
    repo: 'https://github.com/eleazar-nascimento/medan-spa',
    demo: 'https://medan-spa.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · GOVTECH & WEB APIS MODERNAS',
      title: 'Portal de Serviços Públicos Digitais · Prefeitura de Medan',
      subtitle:
        'Continuidade espacial com View Transitions API, CSS Scroll-Driven Animations a 60/120fps, UX orientada a personas e i18n trilíngue',
      intro:
        'Implementação em Single Page Application (SPA) de um hub unificado de serviços públicos digitais (GovTech) construído com React 19, TypeScript 6, Vite 8 e Tailwind CSS v4, integralmente traduzido para Português (pt-BR) com paridade em tempo real para Inglês (en) e Indonésio (id). O projeto substitui bibliotecas pesadas de animação por APIs nativas modernas do navegador — View Transitions API e CSS Scroll-Driven Animations com progressive enhancement — entregando transições de estado contínuas, roteamento programático de foco para acessibilidade e transparência pública interativa.',
      facts: [
        {
          label: 'Meu papel',
          value:
            'Arquitetura front-end, Design System acessível, Web APIs nativas de animação e i18n trilíngue',
        },
        {
          label: 'Entrega',
          value:
            'Hub GovTech completo, busca preditiva, trilhas por persona, painel de transparência, agenda pública e barra de acessibilidade',
        },
        {
          label: 'Stack',
          value:
            'React 19, TypeScript 6, Vite 8, Tailwind CSS v4, View Transitions API, CSS Scroll-Driven Animations, Lucide Icons',
        },
        { label: 'Período', value: '2026 · estudo de caso GovTech' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Portais governamentais e plataformas municipais costumam falhar justamente onde mais deveriam acolher: interfaces fragmentadas por secretarias, excesso de jargão burocrático, baixa acessibilidade para idosos e trocas bruscas de tela que desorientam quem tem menor letramento digital.',
        points: [
          'Jornadas muito distintas dividem a mesma tela inicial: um estudante procurando bolsa, uma família emitindo certidão, um idoso agendando consulta e um empresário renovando alvará.',
          'Trocas abruptas de DOM ao abrir modais de serviço, alternar abas de comunicados ou mudar idioma/tema quebram a referência espacial do cidadão.',
          'Animações de scroll baseadas em listeners JavaScript na main thread causam engasgos (jank) em celulares intermediários e ignoram preferências de movimento reduzido.',
        ],
      },
      decisions: [
        {
          choice:
            'View Transitions API nativa (document.startViewTransition + flushSync) em vez de Framer Motion',
          why: 'Para criar continuidade espacial entre o card clicado (.service-card-item.selected) e o modal de solicitação (#detail-modal-hero), além de suavizar trocas de abas, tema e idioma sem inflar o bundle com motores de layout projection em JS.',
          pros: [
            'Interpolação nativa de geometria e opacidade executada direto na top layer do navegador com 0 KB de dependência externa',
            'Degradação graciosa imediata em navegadores sem suporte à API',
          ],
          cons: [
            'Exige coordenar flushSync do React com limpeza determinística de view-transition-name e gerenciamento manual de foco acessível',
          ],
        },
        {
          choice:
            'CSS Scroll-Driven Animations com Progressive Enhancement via CSS.supports',
          why: 'Vincular a entrada/saída das seções (animation-timeline: view()) e o encolhimento do cabeçalho (animation-timeline: scroll(block root)) diretamente ao compositor CSS elimina cálculos por frame na thread JavaScript.',
          pros: [
            'Rolagem constante a 60/120fps respeitando nativamente @media (prefers-reduced-motion: no-preference)',
            'Fallback automático com IntersectionObserver (21 limiares) quando CSS.supports detecta ausência de suporte',
          ],
          cons: [
            'Requer testar e manter dois caminhos de revelação visual (compositor CSS e observer JS) sincronizados',
          ],
        },
        {
          choice:
            'Internacionalização trilíngue estritamente tipada (PT-BR, EN, ID) + Acessibilidade Universal',
          why: 'Carregar arquivos JSON assíncronos na troca de idioma geraria flash ou layout shift. Estruturei um contrato TypeScript único (interface Translations) via React Context aliado a controles globais de fonte (14px / 16px / 18px) e tema.',
          pros: [
            'Troca instantânea em 0ms entre Português, Inglês e Indonésio com validação em tempo de compilação',
            'Inclusão digital real com controle tipográfico A-/A/A+, alto contraste Light/Dark e atalhos rápidos via FAB',
          ],
          cons: [
            'Todos os três dicionários viajam juntos no bundle principal, decisão adequada ao escopo enxuto de um portal institucional',
          ],
        },
      ],
      challenges: [
        {
          title: 'Shared Element Transition acessível entre cards dinâmicos e modal',
          challenge:
            'Na View Transitions API, dois elementos nunca podem compartilhar o mesmo view-transition-name simultaneamente, e a transição visual não transfere o foco do teclado para dentro do diálogo aberto.',
          solution:
            'Marquei apenas o card ativo com a classe .selected antes de disparar startViewTransition com flushSync, aguardei a promise transition.finished para mover o foco programaticamente ao título #detail-heading do modal e limpei o estado ao fechar, unindo fluidez visual e navegação por teclado.',
        },
        {
          title: 'Descoberta orientada a personas e busca preditiva sem recarregar página',
          challenge:
            'O cidadão raramente sabe o nome formal da secretaria responsável pelo serviço que procura; obrigá-lo a navegar por menus institucionais aumenta o abandono.',
          solution:
            'Combinei três portas de entrada complementares conectadas ao mesmo fluxo de solicitação: autocomplete instantâneo na Navbar, vitrine de acesso rápido com tempo estimado (5 min / 10 min / tempo real) e trilhas segmentadas por perfil demográfico (Estudantes, Famílias, Idosos e Empresários).',
        },
        {
          title: 'Painel de Transparência Pública e Agenda Municipal interativa',
          challenge:
            'Dados orçamentários (execução de obras, e-Ouvidoria e índice de transparência 9.2) e calendários de audiências públicas costumam ser publicados em PDFs estáticos difíceis de consultar no celular.',
          solution:
            'Construí cards analíticos responsivos com contadores progressivos acionados na viewport (CountUp), barras de execução orçamentária em tempo real e um calendário mensal interativo que filtra e destaca os compromissos públicos da Prefeitura ao clicar em cada data.',
        },
      ],
      metrics: {
        title: 'Indicadores de engenharia e experiência',
        note: 'Destaques técnicos de performance, acessibilidade e APIs modernas da Web.',
        items: [
          {
            label: 'Libs de animação & i18n',
            value: '0 KB',
            detail:
              'View Transitions API, CSS Scroll-Driven Animations e Context i18n nativos',
          },
          {
            label: 'Suporte multilíngue',
            value: '3 idiomas',
            detail:
              'Português (PT-BR), Inglês (EN) e Indonésio (ID) com tipagem estrita e 0ms de troca',
          },
          {
            label: 'Jornadas cidadãs',
            value: '4 personas',
            detail:
              'Trilhas para Estudantes, Famílias, Idosos e Empresários + escala tipográfica A-/A/A+',
          },
          {
            label: 'Animações de scroll',
            value: '60/120 fps',
            detail:
              'Executadas na thread do compositor CSS com fallback via IntersectionObserver',
          },
        ],
      },
    },
  },
  {
    slug: 'rag-engine',
    name: 'RAG Engine · Motor Adaptativo em Rust & MCP',
    tagline:
      'Motor de RAG multi-projeto em Rust unindo busca híbrida (ChromaDB + Tantivy BM25), hierarquia Small-to-Big, CRAG e servidor MCP nativo',
    description:
      'Motor de Retrieval-Augmented Generation multi-tenant escrito em Rust (Axum + Tokio) que combina as 4 arquiteturas avançadas de RAG em um único binário: Hybrid RAG (ChromaDB vetorial + Tantivy BM25 lexical via Reciprocal Rank Fusion), Hierarchical RAG em 3 níveis (Documento → Seção → Chunk com expansão Small-to-Big), Multi-Query concorrente e Corrective RAG (CRAG) com grader de relevância, reescrita automática e fallback web via Tavily. Expõe API HTTP com trace completo, servidor MCP nativo (stdio JSON-RPC 2.0) e CLI de avaliação comparativa (Evals).',
    image: '/images/rag-engine.png',
    tech: [
      'Rust',
      'Tokio',
      'Axum',
      'ChromaDB',
      'Tantivy',
      'Gemini AI',
      'MCP',
      'Docker',
    ],
    repo: 'https://github.com/eleazar-nascimento/rag-engine',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · ENGENHARIA DE IA & RUST',
      title: 'RAG Engine · Pipeline Adaptativo em Rust com ChromaDB, Tantivy & MCP',
      subtitle:
        'Busca híbrida RRF, indexação hierárquica Small-to-Big, Multi-Query concorrente, Corrective RAG e servidor MCP nativo em binário único',
      intro:
        'Motor de RAG multi-projeto desenvolvido em Rust (Edition 2021) com Axum 0.8, Tokio, Tantivy 0.22, ChromaDB, pulldown-cmark e Gemini para superar as limitações dos pipelines ingênuos de busca vetorial. Em vez de depender de frameworks pesados em Python, o projeto compila em um único binário de alta performance capaz de operar em três frentes: API HTTP com telemetria detalhada por estágio (/v1/query), servidor MCP nativo via stdio para plugar bases de conhecimento diretamente em agentes e IDEs (Antigravity, Cursor, Claude Desktop) e CLI de Evals para benchmark objetivo entre 5 estratégias de recuperação.',
      facts: [
        {
          label: 'Meu papel',
          value:
            'Arquitetura de IA aplicada, implementação em Rust, servidor MCP e suíte de Evals',
        },
        {
          label: 'Entrega',
          value:
            'Pipeline com 5 modos de RAG, API HTTP Axum, servidor MCP (JSON-RPC 2.0), CLI de Evals e Docker Compose',
        },
        {
          label: 'Stack',
          value:
            'Rust, Tokio, Axum 0.8, Tantivy (BM25), ChromaDB, pulldown-cmark, Gemini API, Tavily, Docker',
        },
        {
          label: 'Período',
          value: '2026 · engenharia de IA aplicada',
        },
      ],
      problem: {
        title: 'O problema',
        description:
          'Pipelines tradicionais de Naive RAG (quebrar textos em blocos fixos e buscar apenas por similaridade de cosseno) falham rapidamente quando aplicados a documentação técnica real e múltiplos repositórios.',
        points: [
          'Embeddings densos capturam intenção semântica, mas erram termos exatos como nomes de endpoints, flags de configuração, códigos de regra ou identificadores que exigem busca lexical (BM25).',
          'Chunks pequenos melhoram a precisão da busca, mas entregam contexto mutilado ao LLM; chunks grandes preservam contexto, mas diluem o vetor e derrubam o ranking.',
          'Sem avaliação ativa do contexto recuperado, o modelo tenta responder mesmo quando os trechos trazidos são ambíguos ou irrelevantes, gerando alucinações silenciosas.',
        ],
      },
      decisions: [
        {
          choice:
            'Binário único em Rust (Axum + Tokio + Tantivy embutido) em vez de stack Python tradicional',
          why: 'Combinar indexação lexical BM25 em disco, chamadas assíncronas paralelas e protocolo MCP via stdio pede baixa latência, tipagem estrita e inicialização instantânea. Com Tantivy embutido no processo Rust e Tokio coordenando I/O concorrente com ChromaDB e Gemini, o motor roda sem overhead de runtime ou garbage collector.',
          pros: [
            'Um único executável atende API HTTP (serve), servidor MCP (mcp) e benchmark comparativo (eval)',
            'Fan-out paralelo real via tokio::task::JoinSet nas reformulações Multi-Query com consumo mínimo de memória',
          ],
          cons: [
            'Implementação manual dos clientes HTTP/JSON-RPC e algoritmos de fusão sem atalhos prontos de LangChain/LlamaIndex',
          ],
        },
        {
          choice:
            'AST Markdown em 3 níveis (Documento → Seção → Chunk) + Hybrid RRF e expansão Small-to-Big',
          why: 'Em vez de fatiar strings às cegas, o parser pulldown-cmark reconstrói a árvore estrutural do Markdown preservando o heading_path (H1 > H2 > H3). A busca cruza vetores (ChromaDB) e BM25 (Tantivy) via Reciprocal Rank Fusion nos chunks finos, filtra top-down por documento e expande os melhores hits para a seção pai completa (Small-to-Big).',
          pros: [
            'Alta precisão na recuperação (chunk fino) aliada a contexto completo e coeso na geração (seção pai)',
            'Isolamento multi-tenant nativo e deduplicação determinística por hash SHA-256 (content_hash)',
          ],
          cons: [
            'Indexa mais unidades por documento (níveis document, section e chunk) em troca de melhor qualidade contextual',
          ],
        },
        {
          choice:
            'Pipeline Adaptativo Corrective RAG (CRAG) em duas passadas em vez de Multi-Query fixo',
          why: 'Disparar reformulações paralelas de LLM e busca externa em toda consulta encarece e atrasa perguntas diretas. O modo padrão crag_full executa primeiro uma passada híbrida hierárquica rápida e aciona um CRAG Grader estruturado (relevant / ambiguous / irrelevant).',
          pros: [
            'Caminho rápido de baixa latência quando o contexto local já tem alta confiança',
            'Auto-correção em consultas difíceis: reescreve a query, relaxa filtros, escala para Multi-Query e usa fallback web opcional (Tavily) ou recusa honesta contra alucinações',
          ],
          cons: [
            'Consultas ambíguas que exigem escalonamento para a Passada 2 incorrem em uma chamada extra ao LLM avaliador',
          ],
        },
      ],
      challenges: [
        {
          title: 'Pureza do stream JSON-RPC 2.0 no servidor MCP via stdio',
          challenge:
            'Clientes MCP (como Antigravity, Cursor e Claude Desktop) conversam com o binário pela entrada/saída padrão (stdin/stdout). Qualquer log de inicialização do Tantivy, trace HTTP ou warning impresso em stdout quebra imediatamente o parser JSON-RPC do host.',
          solution:
            'Projetei o entrypoint MCP (src/mcp.rs) redirecionando toda a árvore do tracing-subscriber estritamente para stderr quando iniciado com o argumento mcp, expondo as tools rag_query, rag_ingest_document e rag_ingest_directory sobre o exato mesmo núcleo de domínio da API HTTP.',
        },
        {
          title: 'Fusão Multi-List RRF e colapso sem duplicação no Small-to-Big',
          challenge:
            'Quando três chunks diferentes da mesma seção pontuam alto tanto no ChromaDB quanto no Tantivy (e em múltiplas queries reformuladas), expandir cada chunk ingenuamente repetiria a mesma seção três vezes no prompt enviado ao Gemini.',
          solution:
            'Implementei Reciprocal Rank Fusion generalizado para N listas ranqueadas preservando vector_rank, bm25_rank e rrf_score nas citações, seguido de um passo de promoção hierárquica que agrupa chunks irmãos pelo parent_id da seção mantendo o maior score acumulado.',
        },
        {
          title: 'Observabilidade determinística (RetrievalTrace) e prova empírica via Eval CLI',
          challenge:
            'Ajustar pesos de recuperação ou prompts de CRAG no escuro costuma melhorar uma pergunta e piorar outras dez sem que o desenvolvedor perceba.',
          solution:
            'Instrumentei cada resposta com um RetrievalTrace completo (estratégias acionadas, queries geradas, hits por motor, notas do CRAG e StageTiming em milissegundos) e construí o subcomando cargo run -- eval, que executa datasets de teste nos 5 modos e gera uma tabela Markdown comparando Source Hit@K, Keyword Recall, escalonamentos CRAG e latência média.',
        },
      ],
      metrics: {
        title: 'Indicadores de arquitetura e engenharia',
        note: 'Capacidades técnicas do motor compilado em Rust e instrumentado para produção.',
        items: [
          {
            label: 'Arquiteturas de RAG',
            value: '4 em 1',
            detail:
              'Hybrid RRF, Hierarchical Small-to-Big, Multi-Query concorrente e Corrective RAG',
          },
          {
            label: 'Modos avaliáveis',
            value: '5 modos',
            detail:
              'Eval CLI comparando Source Hit@K, Keyword Recall, CRAG Escalations e latência',
          },
          {
            label: 'Hierarquia de índice',
            value: '3 níveis',
            detail:
              'AST Markdown em Documento → Seção → Chunk com isolamento multi-tenant e SHA-256',
          },
          {
            label: 'Interfaces no binário',
            value: '3 frentes',
            detail:
              'API REST Axum (/v1/query), Servidor MCP nativo (stdio JSON-RPC 2.0) e CLI de Evals',
          },
        ],
      },
    },
  },
  {
    slug: 'suh-bela-massas',
    name: 'Suh Bela Massas · Encomendas & Gestão de Fornadas',
    tagline:
      'PWA mobile-first com agenda semanal de fornadas, controle transacional de capacidade e painel da cozinha',
    description:
      'Aplicação web progressiva (PWA) construída para uma massaria e padaria artesanal gerenciar vendas sob encomenda, fornadas em dias fixos da semana (com horário de corte) e itens de encomenda aberta (com antecedência mínima de preparo). Reúne calendário inteligente no fuso America/Sao_Paulo com reserva de capacidade sem expor dados de clientes, checkout para WhatsApp com Pix, painel da cozinha (/cozinha) com lista consolidada de receitas do dia, dashboard financeiro (Confirmado vs. Previsto) e gerador de 3 templates 1080×1920 via Canvas para Status.',
    image: '/images/suh-bela-massas.png',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'Supabase',
      'Vitest',
      'Playwright',
    ],
    repo: 'https://github.com/eleazar-nascimento/suh-bela-massas',
    demo: 'https://suh-bela-massas.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · PWA & GESTÃO DE PRODUÇÃO',
      title: 'Suh Bela Massas · Catálogo sob Encomenda, Agenda Semanal & Cozinha',
      subtitle:
        'Clean Architecture, regras de corte e antecedência em America/Sao_Paulo, locks transacionais no Postgres e fila consolidada de produção',
      intro:
        'Aplicação web progressiva (PWA) mobile-first desenvolvida com React 19, TypeScript 6, Vite 8, Tailwind CSS v4, TanStack React Query v5, Zustand v5 e Supabase (PostgreSQL, RLS, RPCs PL/pgSQL, Auth, Realtime e Storage) para a cozinha artesanal Suh Bela Massas. O sistema conecta o catálogo público sob encomenda (/) — capaz de cruzar fornadas de dias fixos da semana, antecedência de preparo e limite diário de unidades — ao painel administrativo da cozinha (/cozinha), que consolida receitas por data, controla o fluxo de preparo e automatiza a divulgação diária no WhatsApp.',
      facts: [
        {
          label: 'Meu papel',
          value:
            'Produto, Clean Architecture + TDD, modelagem SQL/RPC no Supabase e identidade visual autoral',
        },
        {
          label: 'Entrega',
          value:
            'PWA instalável, catálogo com agenda semanal (/), painel da cozinha (/cozinha), 3 templates Canvas e suíte Vitest + Playwright',
        },
        {
          label: 'Stack',
          value:
            'React 19, TypeScript 6, Vite 8, Tailwind CSS v4, TanStack Query v5, Zustand v5, Supabase, Vitest, Playwright, Biome',
        },
        { label: 'Período', value: '2026 · produto real em produção' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Padarias e massarias artesanais que trabalham sob encomenda não operam com estoque de prateleira comum: cada receita depende de fermentação, tempo mínimo de preparo, dias certos de fornada e limite físico do forno.',
        points: [
          'Produtos com regras de agenda distintas convivem no mesmo cardápio: fornadas fixas da semana (como Quarta do Pão Caseiro de Pizza, com corte na terça às 18h) ao lado de massas sob encomenda aberta com antecedência mínima (ex.: 24h).',
          'O calendário público precisa bloquear datas lotadas em tempo real para evitar overbooking da cozinha, mas sem jamais expor dados pessoais (PII) dos outros clientes que já encomendaram.',
          'Anote manual no WhatsApp mistura pedidos de dias diferentes e obriga a cozinheira a somar item por item no papel para descobrir quantas unidades assar em cada manhã.',
        ],
      },
      decisions: [
        {
          choice:
            'Clean Architecture + Ports & Adapters com fallback 100% local (localStorage)',
          why: 'Isolar entidades e regras puras de calendário/corte em domain/, casos de uso em use-cases/ e contratos em shared/ports/ permitiu desenvolver toda a lógica sob TDD no Vitest e alternar no container de DI entre repositórios Supabase e localStorage (sbm_*) sem alterar uma linha de componente.',
          pros: [
            'Regras de datas, cortes, capacidade e carrinho testadas de forma determinística e instantânea',
            'Aplicação roda 100% offline/local para desenvolvimento, testes E2E e demonstração sem banco remoto',
          ],
          cons: [
            'Exige manter paridade contratual estrita entre os adaptadores PL/pgSQL do Supabase e os repositórios locais',
          ],
        },
        {
          choice:
            'RPCs transacionais PL/pgSQL com pg_advisory_xact_lock e proteção de PII via RLS',
          why: 'Confiar apenas no front-end para validar preço, horário de corte ou capacidade diária abriria brecha para adulteração e condições de corrida. Além disso, liberar SELECT público na tabela orders vazaria telefone e endereço dos clientes.',
          pros: [
            'A RPC create_public_order recalcula totais no servidor, valida o corte em America/Sao_Paulo e aplica pg_advisory_xact_lock por (product_id, delivery_date)',
            'A RPC get_daily_reservations expõe apenas quantidades agregadas por data, mantendo orders protegida por RLS',
          ],
          cons: [
            'Regras críticas de elegibilidade existem tanto no domínio TypeScript (UX imediata) quanto na função SQL (garantia transacional), exigindo testes de contrato SQL',
          ],
        },
        {
          choice:
            'Design System autoral artesanal (Light & Dark) + Canvas client-side para marketing',
          why: 'Para transmitir o cuidado de uma massaria artesanal e eliminar dependência de editores externos na rotina da cozinha, criei uma identidade própria (Farinha Quente, Terracota, Manjericão e Ouro Semolina com Fraunces + Plus Jakarta Sans) que se estende até os materiais gerados pelo painel.',
          pros: [
            '3 templates PNG (1080×1920) renderizados localmente via HTML5 Canvas: Agenda da Semana, Especial do Dia e Cardápio sob Encomenda',
            'Upload de fotos com compressão client-side para <= 640px (WebP/JPEG), economizando banda e Storage',
          ],
          cons: [
            'Desenhar tipografia, quebras de linha e badges diretamente na API imperativa do Canvas 2D exige medição manual de layout',
          ],
        },
      ],
      challenges: [
        {
          title: 'Motor de datas elegíveis e detecção de conflitos em carrinhos mistos',
          challenge:
            'Um cliente pode colocar no mesmo carrinho um item exclusivo da fornada de quarta-feira (com corte terça às 18h) e uma lasanha que exige 24h de preparo, ou tentar comprar de madrugada sob fusos diferentes entre navegador e servidor.',
          solution:
            'Centralizei os cálculos temporais em funções puras ancoradas em America/Sao_Paulo que cruzam modo do produto (specific_weekdays vs weekly_open), dias ativos da cozinha, datas bloqueadas e saldo diário restante. Quando o carrinho combina itens de dias incompatíveis, a UI explica exatamente qual produto restringe a agenda para resolução em 1 toque.',
        },
        {
          title: 'Prevenção de overbooking concorrente sem expor pedidos públicos',
          challenge:
            'Se dois clientes enviarem simultaneamente as últimas unidades de uma fornada limitada de 20 pães, uma checagem simples de leitura seguida de escrita aceitaria ambos os pedidos.',
          solution:
            'Na RPC transacional create_public_order (SECURITY DEFINER), apliquei pg_advisory_xact_lock derivado do par (product_id, delivery_date) antes de somar as reservas ativas e gravar o pedido com código único (SBM-...), serializando apenas disputas na mesma receita/data sem travar o restante do cardápio.',
        },
        {
          title: 'Tradução de pedidos individuais em plano diário de cozinha e previsibilidade financeira',
          challenge:
            'Na rotina de produção, olhar dezenas de pedidos separados não responde rápido quanto de massa fresca ou molho precisa ir para a bancada hoje nem quanto do mês já está garantido.',
          solution:
            'Construí no painel /cozinha uma visão dupla por data que agrupa a fila de status (Pendente → Confirmado → Em preparo → Pronto → Entregue) junto à Lista Consolidada de Produção por receita, somada a lançamento manual de encomendas do WhatsApp e dashboard separando Faturamento Confirmado vs. Previsto.',
        },
      ],
      metrics: {
        title: 'Indicadores de arquitetura e operação',
        note: 'Garantias técnicas de consistência, privacidade e automação da operação artesanal.',
        items: [
          {
            label: 'Overbooking em fornadas',
            value: '0',
            detail:
              'Lock transacional pg_advisory_xact_lock por (produto, data) + RLS protegendo PII',
          },
          {
            label: 'Regras de disponibilidade',
            value: '2 modos',
            detail:
              'Dias fixos com corte configurável e encomenda aberta com antecedência em America/Sao_Paulo',
          },
          {
            label: 'Artes para Status',
            value: '3 templates',
            detail:
              'Banners PNG 1080×1920 gerados via Canvas (Agenda, Especial do Dia e Cardápio)',
          },
          {
            label: 'Verificação & TDD',
            value: '4 camadas',
            detail:
              'Testes unitários, integração, contrato SQL no Vitest e fluxos E2E no Playwright',
          },
        ],
      },
    },
  },
  {
    slug: 'catalogo-gelados',
    name: 'Dulka Chup-Chup · Catálogo & Estoque em Tempo Real',
    tagline:
      'PWA com catálogo ao vivo via Supabase Realtime, balcão acessível e checkout via WhatsApp',
    description:
      'Aplicação web progressiva (PWA) construída para um negócio real de bairro (Dulka Chup-Chup), unindo catálogo público em tempo real via WebSockets (Supabase Realtime) com área administrativa do balcão pensada para uso diário por idosos no celular. Traz botões táteis largos (>= 56px), desfazer em 1 toque, compressão de fotos client-side para o Supabase Storage, gerador de arte PNG (1080×1920) via Canvas para Status, QR Code imprimível e dashboard mensal de vendas.',
    image: '/images/catalogo-gelados.png',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'Supabase',
      'Vitest',
      'PWA',
    ],
    repo: 'https://github.com/eleazar-nascimento/catalogo-gelados',
    demo: 'https://catalogo-gelados.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · PWA & TEMPO REAL',
      title: 'Dulka Chup-Chup · Catálogo Digital & Balcão em Tempo Real',
      subtitle:
        'Clean Architecture, Supabase Realtime + Auth/RLS, debounce atômico de estoque e UX acessível para celular',
      intro:
        'Aplicação web progressiva (PWA) desenvolvida com React 19, TypeScript, Vite 8, Tailwind CSS v4, TanStack React Query, Zustand e Supabase (PostgreSQL, Realtime, Auth, Storage e RLS) para um negócio real de bairro. O projeto resolve duas pontas da operação: permite que clientes consultem o estoque do freezer ao vivo e montem pedidos prontos para o WhatsApp (/), enquanto a vendedora controla baixas, reposições, vendas do mês e divulgação em 1 toque no celular (/balcao).',
      facts: [
        {
          label: 'Meu papel',
          value: 'Produto, Clean Architecture front-end, modelagem Supabase e UX acessível',
        },
        {
          label: 'Entrega',
          value:
            'PWA instalável, catálogo público (/), balcão (/balcao), gerador de arte Canvas e dashboard mensal',
        },
        {
          label: 'Stack',
          value:
            'React 19, TypeScript, Vite 8, Tailwind CSS v4, TanStack Query, Zustand, Supabase, Vitest',
        },
        { label: 'Período', value: '2026 · produto real em produção' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Negócios locais de venda direta sofrem com dois gargalos diários: clientes perguntam sabor por sabor no WhatsApp o que tem no freezer, e o controle manual em papel ou memória gera furos de estoque e retrabalho.',
        points: [
          'A operadora do balcão é idosa e usa o celular com uma mão: botões pequenos, fluxos cheios de confirmações ou perda de dados por clique acidental inviabilizariam o uso diário.',
          'Baixas rápidas em sequência (-1, -1, -5) não podem perder cliques nem sobrescrever o estoque por condição de corrida entre requisições.',
          'O projeto precisa rodar com custo zero em produção (planos gratuitos da Vercel e Supabase), inclusive com fallback em localStorage quando offline ou sem backend configurado.',
        ],
      },
      decisions: [
        {
          choice:
            'Clean Architecture em camadas + TanStack Query (Server State) vs Zustand (Client State)',
          why: 'Separar regras puras em domain/ (sem React nem Supabase), orquestração em use-cases/ e adaptadores em infra/ permite testar as regras de catálogo e carrinho com Vitest e trocar Supabase por localStorage sem tocar na UI. TanStack Query cuida do cache remoto e do feed Realtime, enquanto Zustand gerencia carrinho, checkout e filtros.',
          pros: [
            'Regras de domínio e store cobertas por testes unitários no Vitest',
            'Fallback transparente para localStorage em desenvolvimento/offline',
          ],
          cons: [
            'Mais diretórios e contratos iniciais do que um CRUD acoplado diretamente aos componentes',
          ],
        },
        {
          choice: 'UI otimista + debounce de 450ms + RPC atômica no PostgreSQL',
          why: 'Ao tocar repetidamente em -1 ou +1 no balcão, atualizar o banco a cada clique geraria rajadas de requisições e race conditions. A interface aplica atualização otimista imediata, acumula os deltas por 450ms e envia uma RPC atômica (GREATEST(0, stock + delta)) ao Supabase.',
          pros: [
            'Resposta visual instantânea com feedback háptico (navigator.vibrate) e botão Desfazer em 1 toque',
            'Zero perda de cliques ou sobrescrita concorrente no estoque',
          ],
          cons: [
            'Exige sincronização cuidadosa entre o acumulador local de deltas e os eventos recebidos via Supabase Realtime',
          ],
        },
        {
          choice: 'Compressão de imagens no navegador + Supabase Auth com RLS',
          why: 'Para manter o projeto no plano gratuito do Supabase Storage e carregar rápido no 4G dos clientes, o upload redimensiona fotos para até 640px e converte para WebP/JPEG (~40–60 KB) no próprio navegador antes do envio, removendo automaticamente a foto antiga ao trocar ou excluir.',
          pros: [
            'Leitura pública liberada (anon) e escrita/dashboard/upload protegidos por RLS (authenticated)',
            'Consumo mínimo de banda e armazenamento no Storage',
          ],
          cons: [
            'Dependência de suporte do navegador à API Canvas/WebP para compressão client-side',
          ],
        },
      ],
      challenges: [
        {
          title: 'Acessibilidade diária para uso por idosos no celular',
          challenge:
            'Interfaces padrão de painel administrativo têm alvos de toque pequenos, textos densos e risco alto de erro irreversível ao dar baixa no estoque.',
          solution:
            'Projetei a tela /balcao com botões táteis largos (>= 56px), touch-action: manipulation, salvamento automático, pulso visual na alteração, aviso de Desfazer que reverte tanto o estoque quanto o registro de venda, e filtro "Precisa Produzir" para itens zerados ou com <= 5 unidades.',
        },
        {
          title: 'Sincronização em tempo real entre balcão, catálogo e checkout',
          challenge:
            'Se o último Chup-Chup de um sabor acaba no balcão enquanto o cliente monta o carrinho, o pedido no WhatsApp chegaria com item esgotado.',
          solution:
            'Conectei o Supabase Realtime via WebSockets aos hooks do TanStack Query, atualizando o catálogo público instantaneamente e limitando (clamping) automaticamente as quantidades do carrinho ao estoque real disponível.',
        },
        {
          title: 'Divulgação diária sem depender de ferramentas externas',
          challenge:
            'A vendedora precisava divulgar os sabores disponíveis do dia no Status do WhatsApp e no portão de casa sem saber usar editores de imagem.',
          solution:
            'Implementei geração de lista formatada para WhatsApp, gerador de arte PNG (1080×1920) via HTML5 Canvas pronto para Status/Stories e modal de QR Code imprimível direto no painel.',
        },
      ],
      metrics: {
        title: 'Indicadores de arquitetura e operação',
        note: 'Destaques técnicos da operação em produção com custo zero.',
        items: [
          {
            label: 'Custo de infraestrutura',
            value: 'R$ 0',
            detail:
              'Vercel (SPA) + Supabase (Postgres, Realtime, Auth, Storage) nos planos gratuitos',
          },
          {
            label: 'Alvo de toque no balcão',
            value: '>= 56px',
            detail:
              'Botões táteis com debounce de 450ms, RPC atômica e Desfazer em 1 toque',
          },
          {
            label: 'Peso das fotos',
            value: '~40–60 KB',
            detail:
              'Compressão client-side para até 640px em WebP/JPEG antes do upload',
          },
          {
            label: 'Arte para Status',
            value: '1080×1920',
            detail:
              'Card PNG gerado localmente via HTML5 Canvas + QR Code imprimível',
          },
        ],
      },
    },
  },
  {
    slug: 'nft-marketplace',
    name: 'Kurio · NFT Marketplace',
    tagline:
      'Marketplace de NFTs com estado em tempo real, idempotência no checkout e simulação de rede',
    description:
      'Aplicação completa de Marketplace de NFTs em React 19, TypeScript, TanStack Router, TanStack Query, Axios, Socket.IO, Tailwind CSS e shadcn/ui. Inclui catálogo paginado com filtros combináveis e cancelamento via AbortSignal, favoritos com atualização otimista e rollback, checkout idempotente (Idempotency-Key + quoteFingerprint), engine em tempo real com MSW + @mswjs/socket.io-binding e painel interativo com 15 cenários de rede e falha.',
    image: '/images/nft-marketplace.png',
    tech: [
      'React',
      'TypeScript',
      'TanStack Router',
      'TanStack Query',
      'Tailwind CSS',
      'Socket.IO',
      'MSW',
      'Playwright',
    ],
    repo: 'https://github.com/eleazar-nascimento/nft-marketplace',
    demo: 'https://nft-marketplace-seven-sooty.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · WEB & TEMPO REAL',
      title: 'Kurio · NFT Marketplace',
      subtitle:
        'Catálogo paginado, favoritos otimistas, checkout idempotente e eventos em tempo real com MSW + Socket.IO',
      intro:
        'Aplicação web de Marketplace de NFTs construída com React 19, TypeScript, TanStack Router, TanStack Query, Axios, Tailwind CSS, shadcn/ui e Zod. Estruturada em camadas desacopladas (contratos Zod, cliente HTTP puro, hooks de estado e camada de mocks isolada com MSW e @mswjs/socket.io-binding), a aplicação reproduz fluxos reais de e-commerce Web3 — incluindo mesclagem de carrinho visitante ao autenticar, aritmética decimal em ETH via BigInt em wei, reconciliação em tempo real via Socket.IO e painel de simulação com 15 presets de latência e falha.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Arquitetura front-end, contratos tipados, camada de mocks e suíte E2E',
        },
        {
          label: 'Entrega',
          value:
            '9 telas funcionais, painel de 15 cenários MSW + Socket.IO, 12 cenários E2E e auditoria Lighthouse',
        },
        {
          label: 'Stack',
          value:
            'React 19, TypeScript, TanStack Router, TanStack Query, Axios, Socket.IO, Tailwind CSS, shadcn/ui, Zod, MSW, Playwright',
        },
        { label: 'Período', value: '2026 · desafio técnico front-end' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Marketplaces de ativos digitais exigem consistência rigorosa entre catálogo, carrinho, cotação e liquidação — especialmente sob latência variável, atualizações concorrentes de preço/estoque e falhas parciais de rede.',
        points: [
          'Evitar compras duplicadas ou divergência de valores quando ocorrem timeouts no envio do pedido ou mudanças de preço/estoque em tempo real.',
          'Manter a interface responsiva com atualizações otimistas (como curtidas/favoritos) sem deixar o cache inconsistente quando o servidor retorna erro.',
          'Demonstrar e testar de forma determinística cenários extremos de rede (offline, 503, respostas fora de ordem, sessão expirada e recusa de carteira) diretamente no navegador.',
        ],
      },
      decisions: [
        {
          choice:
            'Camada de rede isolada com MSW + @mswjs/socket.io-binding e contratos Zod compartilhados',
          why: 'Em vez de espalhar dados falsos pelos componentes, todas as chamadas passam por uma instância Axios pura (/api/*) validada por schemas Zod e interceptada no Service Worker, mantendo o código da UI agnóstico ao ambiente de simulação.',
          pros: [
            'Permite alternar entre 15 cenários de rede em tempo real sem alterar código de produção',
            'Contratos REST e eventos Socket.IO validados com a mesma tipagem TypeScript + Zod',
          ],
          cons: [
            'Exige inicialização assíncrona do mock runtime antes de importar a árvore React para que o engine.io-client capture o WebSocket interceptado',
          ],
        },
        {
          choice:
            'Checkout idempotente com Idempotency-Key, quoteFingerprint e aritmética em wei (BigInt)',
          why: 'Valores em ETH sofrem erros de precisão em ponto flutuante e reenvios após timeout podem duplicar pedidos. A camada de domínio calcula totais em wei usando BigInt, gera um fingerprint criptográfico da cotação e reutiliza a mesma Idempotency-Key em retentativas.',
          pros: [
            'Recuperação segura após 504 TIMEOUT sem duplicar a compra',
            'Bloqueio automático e alerta acessível quando o preço ou estoque muda antes da confirmação',
          ],
          cons: [
            'Aumenta a complexidade do fluxo de revisão no checkout ao exigir confirmação explícita (POST /api/cart/acknowledge) quando a cotação fica obsoleta',
          ],
        },
        {
          choice:
            'Isolamento de cache por usuário no TanStack Query e cancelamento via AbortSignal',
          why: 'Contas diferentes e sessões de visitante não podem vazar dados em cache. Todas as query keys privadas incluem o userId (e escopo guest/user para carrinho) e todos os queryFn repassam o AbortSignal ao Axios.',
          pros: [
            'Descarta respostas lentas fora de ordem quando filtros e buscas mudam rapidamente',
            'Preserva rascunho de checkout e rota de retorno ao expirar sessão, retomando o fluxo após novo login',
          ],
          cons: [
            'Requer disciplina na invalidação coordenada e mesclagem do carrinho visitante (X-Guest-Cart-Id) no login/cadastro',
          ],
        },
      ],
      challenges: [
        {
          title: 'Interceptação do Socket.IO v4 pelo MSW antes da avaliação de módulos',
          challenge:
            'O engine.io-client captura globalThis.WebSocket no momento em que o módulo é carregado, e o WebSocketHandler do MSW remove o prefixo /socket.io/ do pathname antes de comparar a URL.',
          solution:
            'A inicialização em src/main.tsx aguarda await startMockRuntime() antes do import dinâmico de App.tsx, e o handler WebSocket utiliza ws.link(/^wss?:\\/\\//) com controle explícito de salas e autenticação por conexão (session.identify).',
        },
        {
          title: 'Reconciliação de eventos em tempo real fora de ordem ou duplicados',
          challenge:
            'Eventos nft.updated e order.updated podem chegar duplicados ou com versão anterior à já obtida via REST.',
          solution:
            'O RealtimeProvider mantém um Set de IDs já processados (seenEventsRef) e um Map de versões por recurso (versionsRef) alimentado tanto pelo REST quanto pelo Socket.IO, descartando eventos obsoletos e revalidando queries ativas na reconexão.',
        },
        {
          title: 'Contraste WCAG AA em tema escuro e estabilidade visual (CLS)',
          challenge:
            'A paleta escura (#2B2B2B / #3B3B3B) exige calibração cuidadosa de contraste e dimensionamento de imagens para evitar deslocamento de layout.',
          solution:
            'Os textos secundários (#C7C7C5 / #B5B5B3) e botões primários foram calibrados para razão acima de 4.5:1, e os assets locais (16 artes SVG de NFTs e 12 avatares) usam dimensões explícitas e fetchPriority="high" nos destaques.',
        },
      ],
      metrics: {
        title: 'Auditoria Lighthouse e cobertura de testes',
        note: 'Mediana de 3 execuções no Lighthouse 13.6.0 (Chromium Headless) sobre o build de produção + suíte E2E.',
        items: [
          {
            label: 'Lighthouse · Desktop (/)',
            value: '100',
            detail:
              'Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100 (LCP 737ms)',
          },
          {
            label: 'Lighthouse · Mobile (/)',
            value: '94',
            detail:
              'Performance 94 · Accessibility 100 · Best Practices 100 · SEO 100 (CLS 0)',
          },
          {
            label: 'Suíte E2E Playwright',
            value: '12 cenários',
            detail:
              'Catálogo, auth, favoritos otimistas, checkout, carteiras, tempo real e regressão visual',
          },
          {
            label: 'Presets de simulação',
            value: '15 cenários',
            detail:
              'Latência variável, out-of-order, offline, 503, timeout idempotente e recusa',
          },
        ],
      },
    },
  },
  {
    slug: 'econo-market',
    name: 'EconoMarket · Lista & Comparador de Preços',
    tagline: 'App mobile Offline-First que rastreia inflação doméstica via NFC-e e IA',
    description:
      'Aplicativo mobile Offline-First em React Native (Expo SDK 58) e WatermelonDB feito para quem repete as compras do mês: clona cestas anteriores com 1 toque, calcula em tempo real a variação de preço item a item no corredor do mercado e escaneia notas fiscais de forma híbrida — via QR Code da NFC-e direto da SEFAZ ou foto do cupom com OCR multimodal (Gemini Flash Vision). Acompanha Landing Page em React 19 com simulador interativo do carrinho.',
    image: '/images/econo-market.png',
    tech: [
      'React Native',
      'Expo',
      'TypeScript',
      'WatermelonDB',
      'NativeWind',
      'Zustand',
      'Gemini AI',
    ],
    repo: 'https://github.com/eleazar-nascimento/econo-market',
    demo: 'https://econo-market-lp-one.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · MOBILE & WEB LP',
      title: 'EconoMarket · Lista Inteligente & Comparador de Preços',
      subtitle:
        'App mobile Offline-First com WatermelonDB, scanner híbrido NFC-e + IA e Landing Page com simulador ao vivo',
      intro:
        'Aplicativo mobile construído com React Native 0.88, Expo SDK 58, Expo Router, NativeWind v4 e WatermelonDB para resolver uma dor real do orçamento familiar: descobrir quais produtos da compra do mês subiram ou caíram de preço antes de chegar ao caixa. Além do app nativo com banco relacional local e scanner híbrido de notas fiscais, o projeto conta com uma Landing Page em React 19 e Vite com um simulador interativo para o visitante testar a dinâmica de preços no próprio navegador.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Produto, arquitetura mobile Offline-First, Design System e Landing Page',
        },
        {
          label: 'Entrega',
          value:
            'App mobile (iOS/Android), scanner NFC-e + OCR IA, dashboard de 6 meses e Landing Page interativa',
        },
        {
          label: 'Stack',
          value:
            'React Native 0.88, Expo SDK 58, Expo Router, WatermelonDB, Zustand, NativeWind v4, Reanimated 4, Gemini 2.5 Flash',
        },
        { label: 'Período', value: '2026 · produto autoral' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Quem faz a compra mensal da casa costuma repetir de 70% a 90% dos itens da cesta básica, mas perde a referência de quanto pagou no mês passado e só descobre a inflação silenciosa quando passa no caixa. Construir um app realmente útil dentro do supermercado exigiu resolver restrições físicas e técnicas importantes.',
        points: [
          'Supermercados frequentemente têm sinal de celular ruim ou inexistente nos corredores do fundo, então o app não pode depender de rede para criar listas, marcar itens ou comparar preços.',
          'Digitar preço por preço de dezenas de produtos é inviável: a entrada de dados precisa ser instantânea via nota fiscal, mas também tolerar cupons térmicos amassados ou feiras sem QR Code.',
          'O uso acontece com uma mão empurrando o carrinho e a outra segurando o celular sob iluminação fluorescente intensa, exigindo alto contraste e ações concentradas na zona do polegar (Thumb Zone).',
        ],
      },
      decisions: [
        {
          choice: 'WatermelonDB (SQLite reativo) em vez de AsyncStorage ou API REST direta',
          why: 'Listas recorrentes, histórico de compras de 6 meses e cruzamento de preços por produto pedem consultas relacionais rápidas no próprio aparelho. O WatermelonDB roda em thread nativa sobre SQLite, expõe observáveis RxJS para a UI e já traz o protocolo pullChanges/pushChanges pronto para sincronizar com Supabase PostgreSQL.',
          pros: [
            'Operação 100% Offline-First com leitura e gravação instantâneas no dispositivo',
            'Modelagem relacional em 5 tabelas (products, shopping_lists, shopping_list_items, purchases e purchase_items) pronta para sync em nuvem',
          ],
          cons: [
            'Exige configuração nativa e cuidado com compatibilidade do Gradle em versões recentes do Expo SDK',
          ],
        },
        {
          choice: 'Scanner híbrido: QR Code NFC-e (SEFAZ) + Fallback OCR com Gemini Flash Vision',
          why: 'Nenhuma tecnologia única cobre 100% das compras. O QR Code da NFC-e entrega precisão contábil absoluta direto da SEFAZ em 1 segundo, enquanto a visão computacional multimodal do Gemini 2.5 Flash resolve cupons rasurados ou recibos de feiras e padarias.',
          pros: [
            'Convergência dos dois canais para o mesmo contrato JSON normalizado antes de gravar no banco',
            'Tela de conferência intermediária garante que nenhum item entre no histórico sem revisão do usuário',
          ],
          cons: [
            'O fallback de IA exige compressão da foto e proxy via Edge Function para proteger a chave e controlar cota por plano',
          ],
        },
        {
          choice: 'Design System Fresh Market (Light First) e ergonomia Thumb-First',
          why: 'Telas escuras refletem as lâmpadas tubulares de teto dos supermercados e dificultam a leitura em movimento. Desenhei uma paleta clara em Slate 50 (#F8FAFC) com contraste 14:1, semiótica financeira imediata (Esmeralda para economia, Coral para inflação) e alvos de toque mínimos de 44px.',
          pros: [
            'Leitura imediata sob luz forte e operação confortável com apenas uma mão',
            'Gaveta dinâmica "No Carrinho" com feedback tátil (15ms) mantém no topo apenas o que ainda falta pegar',
          ],
          cons: [
            'Exige disciplina visual para manter densidade de informação (preço atual, preço anterior e variação percentual) sem poluir o card',
          ],
        },
      ],
      challenges: [
        {
          title: 'Normalização de descrições abreviadas de cupons fiscais e cálculo de inflação',
          challenge:
            'Cada rede de supermercado imprime abreviações diferentes na nota (como "LT INT PIRACANJUBA 1L" vs "Leite Integral Piracanjuba"), o que quebraria a série histórica do produto e o cálculo de variação mês a mês.',
          solution:
            'Estruturei o motor de comparação usando o código de barras EAN/GTIN (<cEAN> da NFC-e) como chave primária de identidade sempre que presente, somado ao mapeamento de nome canônico na tela de conferência. Com o vínculo garantido, o serviço calcula a variação percentual item a item e classifica automaticamente em Promoção (≤ -3%), Estável (entre -3% e +3%) ou Inflação (≥ +3%).',
        },
        {
          title: 'Quebra de compilação Java do WatermelonDB no Gradle 9.4 (Expo SDK 58)',
          challenge:
            'No AGP 8+/Gradle 9.4 do Expo SDK 58, a geração automática de BuildConfig em bibliotecas foi desativada por padrão, fazendo o build Android falhar em WMDatabaseDriver.java. Além disso, injetar afterEvaluate no build.gradle falha no Gradle 9.4 porque os subprojetos já estão avaliados.',
          solution:
            'Criei uma solução em dupla camada sem tocar no ciclo de avaliação do Gradle: um script de postinstall e um Expo Config Plugin (withWatermelonDBAndroidFix) que aplicam patch determinístico direto nos arquivos Java nativos antes do prebuild, acompanhados de um teste guardrail na pipeline CI (uiIntegrity.test.ts) que impede regressões.',
        },
        {
          title: 'Dashboard analítico de 6 meses e Raio-X por produto sem travar a thread JS',
          challenge:
            'A usuária precisava comparar não só o mês atual contra o anterior, mas qualquer par de meses do semestre, visualizar a curva individual de cada item (menor e maior preço pago) e clonar compras antigas com 1 toque.',
          solution:
            'Combinei Zustand com seletores derivados para agregar as cestas históricas, alimentando um gráfico de barras tátil de 6 meses, o comparador flexível (Mês A vs Mês B) e o Raio-X por produto. Toda a jornada crítica é validada de ponta a ponta com testes unitários, Playwright e fluxos mobile no Maestro.',
        },
      ],
      landingPage: {
        title: 'Landing Page & Simulador Interativo ao Vivo',
        subtitle:
          'Desenvolvida em React 19, Vite e Tailwind CSS para demonstrar o valor do app antes mesmo do download',
        url: 'https://econo-market-lp-one.vercel.app',
        description:
          'Para apresentar o EconoMarket e validar a proposta de valor na web, construí uma Landing Page dedicada que reproduz a identidade Fresh Market & Smart Saver do aplicativo. Em vez de exibir apenas telas estáticas, a página traz um simulador funcional do carrinho para que qualquer pessoa sinta na prática como o comparador de inflação doméstica funciona.',
        highlights: [
          {
            title: 'Simulador interativo de carrinho em tempo real',
            description:
              'Permite marcar produtos no carrinho, alterar quantidades e resetar a cesta, recalculando instantaneamente em BRL o gasto previsto, o comparativo com o mês anterior e os badges de economia ou aumento.',
          },
          {
            title: 'Vitrine do Scanner Híbrido (NFC-e SEFAZ + IA Vision)',
            description:
              'Explica visualmente os dois caminhos de captura — leitura de QR Code em 1 segundo direto da SEFAZ e foto do cupom via Gemini Flash Vision — até a tela de conferência.',
          },
          {
            title: 'Arquitetura orientada à conversão e Progressive Onboarding',
            description:
              'Comunica a garantia 100% Offline-First, tabela comparativa contra listas comuns de papel/bloco de notas, depoimentos de uso real e FAQ técnico sobre privacidade e funcionamento sem internet.',
          },
        ],
      },
      metrics: {
        title: 'Indicadores de engenharia e produto',
        note: 'Métricas da arquitetura mobile Offline-First, IA e suíte de verificação.',
        items: [
          {
            label: 'Operação Offline-First',
            value: '100%',
            detail: '5 tabelas relacionais no WatermelonDB sem depender de rede no mercado',
          },
          {
            label: 'Leitura via QR NFC-e',
            value: '~1s',
            detail: 'Extração exata de itens, EAN e centavos + fallback Gemini Vision',
          },
          {
            label: 'Custo de IA por cupom',
            value: '<R$0,001',
            detail: 'Foto comprimida enviada ao Gemini 2.5 Flash com saída JSON tipada',
          },
          {
            label: 'Cobertura E2E & CI',
            value: '3 camadas',
            detail: 'Testes unitários de regras/parser, Playwright Web e 4 fluxos Maestro',
          },
        ],
      },
    },
  },
  {
    slug: 'nomad-log',
    name: 'NomadLog · Diário de Bordo & Gastos Offline',
    tagline: 'Copiloto 100% offline para mochileiros: roteiro, câmbio multimoedas e altimetria',
    description:
      'Aplicação multiplataforma (iOS, Android e Web) construída com React Native 0.88, Expo SDK 58, Expo Router, Zustand e Reanimated 4 para viajantes em destinos remotos ou sem roaming internacional. Reúne roteiro flexível conectado às despesas, conversor multimoedas com snapshot congelado, mapa vetorial 2D com perfil altimétrico em SVG, checklist de mochila com balança em kg e fila de mutações offline. Acompanha Landing Page bilíngue com simulador de câmbio e preview interativo.',
    image: '/images/nomad-log.png',
    tech: [
      'React Native',
      'Expo',
      'TypeScript',
      'Zustand',
      'NativeWind',
      'Reanimated',
      'SVG',
    ],
    repo: 'https://github.com/eleazar-nascimento/nomad-log',
    demo: 'https://nomad-log-lp.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · MOBILE & WEB LP',
      title: 'NomadLog · Diário de Bordo & Despesas Offline',
      subtitle:
        'Roteiro dinâmico, câmbio multimoedas em 0ms, mapa vetorial com altimetria e fila de sincronização offline',
      intro:
        'Aplicativo multiplataforma (iOS, Android e Web) desenvolvido com React Native 0.88, Expo SDK 58, Expo Router, NativeWind v4, Zustand e Reanimated 4 sob uma premissa inegociável: a internet é um aprimoramento passageiro, nunca um pré-requisito. Criado para mochileiros, trilheiros e nômades digitais que cruzam fronteiras em modo avião ou sem sinal, o NomadLog unifica itinerário dia a dia, controle financeiro multimoedas, mapa topográfico em SVG, diário de memórias e balança de bagagem em uma única experiência a 60fps.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Produto, arquitetura Offline-First, Design System Dark e Landing Page',
        },
        {
          label: 'Entrega',
          value:
            'App multiplataforma (iOS/Android/Web), motor de câmbio offline, mapa vetorial SVG, hub de exportação (CSV/JSON/MD) e LP bilíngue',
        },
        {
          label: 'Stack',
          value:
            'React Native 0.88, Expo SDK 58, Expo Router, Zustand 5, NativeWind v4, Reanimated 4.7, React Native SVG, AsyncStorage',
        },
        { label: 'Período', value: '2026 · produto autoral' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Aplicativos tradicionais de viagem (como Wanderlog, Polarsteps e TravelSpend) funcionam bem no Wi-Fi de casa, mas falham ou cobram caro quando o viajante está no meio de uma trilha na montanha, em um trem noturno ou economizando roaming internacional. Além disso, obrigam a pessoa a alternar entre 3 ou 4 apps desconectados.',
        points: [
          'Falta de sinal e custo de roaming: em travessias remotas ou feiras de rua no exterior, consultar cotação online ou carregar tiles pesados do Google Maps simplesmente trava a tela.',
          'Desconexão entre roteiro e orçamento: quem planeja um passeio em Baht tailandês ou Dong vietnamita não consegue vincular o custo previsto da parada ao gasto real convertido para Reais.',
          'Performance em múltiplos domínios: atualizar itens da mochila, lançar despesas ou animar contadores não pode disparar re-renderizações em cascata nem drenar a bateria do aparelho.',
        ],
      },
      decisions: [
        {
          choice: 'Zustand com seletores atômicos e Fila de Mutações em vez de React Context',
          why: 'O app gerencia 5 entidades interligadas (Trip, Waypoint, Expense, JournalEntry e PackingItem) mais a fila de sincronização. No React Context, marcar um item na mochila re-renderizaria o mapa e o extrato financeiro; com Zustand, cada componente assina apenas sua fatia de estado e serviços em background leem a fila via getState().',
          pros: [
            'Zero re-renderização cruzada entre abas, mantendo animações a 60fps em aparelhos intermediários',
            'Trilha de auditoria baseada em Event Sourcing (MutationItem) pronta para reconciliação em lote quando houver Wi-Fi',
          ],
          cons: [
            'Exige disciplina na modelagem de chaves estrangeiras (como linkedExpenseId entre parada e despesa) no estado normalizado',
          ],
        },
        {
          choice: 'Mapa vetorial 2D e perfil altimétrico em SVG em vez de Google Maps / Mapbox',
          why: 'SDKs de mapas tradicionais dependem de tiles online, pesam no bundle e drenam bateria com GPS contínuo. Construí um motor gráfico próprio com react-native-svg usando curvas de Bézier para a rota e gráfico de área para a altimetria das trilhas.',
          pros: [
            'Renderização instantânea 100% offline com cálculo de pico de altitude, distância acumulada e status por parada',
            'Modo duplo interativo que alterna com 1 toque entre o traçado da rota e o perfil topográfico de elevação em metros',
          ],
          cons: [
            'Não substitui navegação curva a curva de trânsito urbano, focando na visualização de trechos, waypoints e relevo',
          ],
        },
        {
          choice: 'NativeWind v4 + Reanimated 4 próprios em vez de bibliotecas fechadas (Gluestack)',
          why: 'Bibliotecas de UI pesadas trazem sobrecarga de runtime e atritos com React 19 e Expo SDK 58. Desenhei um Design System Dark Slate (#0F121A) de alto contraste com tokens semânticos (Laranja Aventura, Âmbar Moeda, Azul Bússola e Verde Trilha) e animações na UI thread.',
          pros: [
            'Zero overhead de pacotes externos de estilo e adaptação exata à Dynamic Island do iPhone via useSafeAreaInsets',
            'Micro-interações fluidas: entrada em cascata (FadeInDown spring), contadores interpolados (AnimatedNumber) e anel circular da mochila',
          ],
          cons: [
            'Todos os primitivos visuais (cards, modais, barras de progresso e moldura web DeviceFrame) foram construídos sob medida',
          ],
        },
      ],
      challenges: [
        {
          title: 'Motor de câmbio multimoedas Stale-While-Revalidate com pivô em USD',
          challenge:
            'Em uma viagem por múltiplos países (como Tailândia, Vietnã e Europa), o viajante paga em moedas locais de naturezas muito diferentes — incluindo moedas de alta denominação sem centavos, como VND e CLP — e precisa saber o valor em BRL em milissegundos, mesmo em modo avião.',
          solution:
            'Modelei um motor bidirecional que usa o USD como pivô universal sobre um snapshot local de taxas. Quando há conexão, o serviço fxApi atualiza o snapshot com timeout proativo de 4 segundos via AbortController (para que redes lentas de hostel nunca travem a UI); sem sinal, opera sobre o último snapshot congelado e formata automaticamente casas decimais conforme a moeda.',
        },
        {
          title: 'Ponte entre Roteiro e Finanças (Previsão vs. Realidade em 1 toque)',
          challenge:
            'Nos planejadores comuns, o itinerário e a planilha de gastos são mundos separados: o viajante prevê gastar 300 Baht em um parque nacional, mas depois precisa redigitar tudo na aba financeira, perdendo a comparação entre o planejado e o executado.',
          solution:
            'Criei um vínculo relacional 1:1 (linkedExpenseId) entre Waypoint e Expense. Cada parada do roteiro aceita custo estimado e exibe o botão "+ Lançar Gasto", que abre o modal financeiro já preenchido e alimenta o termômetro diário de Previsto vs. Realizado, além de permitir mover paradas entre dias ou ajustar horários (-30m / +30m) com 1 toque.',
        },
        {
          title: 'Soberania de dados e Hub de Exportação (CSV UTF-8 BOM, JSON e Markdown)',
          challenge:
            'Muitos apps prendem os dados do usuário na nuvem ou cobram assinatura cara para exportar uma planilha de rateio ao fim da viagem.',
          solution:
            'Implementei na central de configurações um gerador local que exporta toda a viagem em três formatos sem depender de servidor: planilha CSV com cabeçalho UTF-8 BOM (para abrir com acentuação perfeita no Excel e Google Sheets), backup estruturado completo em JSON e relatório narrativo em Markdown pronto para compartilhar.',
        },
      ],
      landingPage: {
        title: 'Landing Page Bilíngue & Preview Interativo',
        subtitle:
          'Construída em React 19, TypeScript e Tailwind CSS com internacionalização PT/EN e testes de acessibilidade',
        url: 'https://nomad-log-lp.vercel.app',
        description:
          'Para posicionar o NomadLog frente a concorrentes globais como Wanderlog e Polarsteps, desenvolvi uma Landing Page de alta conversão totalmente bilíngue (pt-BR e en-US) e acessível (navegação por teclado, skip links e regiões ARIA). A página permite experimentar os diferenciais técnicos do app diretamente no navegador.',
        highlights: [
          {
            title: 'Mockup interativo com Altimetria SVG, Painel e Exportação',
            description:
              'Simula o app real em três abas interativas: Roteiro & Mapa Vetorial (alternando entre curva de elevação de 1.850m e GPS vetorial), Painel Financeiro + Balança de Bagagem e Central de Exportação com cópia de Markdown e download de CSV/JSON.',
          },
          {
            title: 'Conversor de câmbio offline ao vivo no navegador',
            description:
              'Permite digitar valores em Baht (THB), Dong (VND), Euro, Dólar, Iene ou Pesos e visualizar na hora a conversão com taxas congeladas em cache para BRL ou USD conforme o idioma ativo.',
          },
          {
            title: 'Matriz de Benchmark Competitivo (NomadLog vs. Wanderlog vs. Polarsteps)',
            description:
              'Tabela responsiva (com visão em cards empilhados no mobile) que contrasta de forma transparente a arquitetura 100% offline gratuita, a ponte Roteiro ⇄ Gastos e a soberania de dados.',
          },
        ],
      },
      metrics: {
        title: 'Indicadores de engenharia e produto',
        note: 'Números da arquitetura Offline-First, motor de câmbio e animações nativas.',
        items: [
          {
            label: 'Dados de roaming gastos',
            value: '0 KB',
            detail: '100% funcional em modo avião com fila local de mutações',
          },
          {
            label: 'Conversão multimoedas',
            value: '0 ms',
            detail: 'Cálculo bidirecional em memória via snapshot + sync com timeout de 4s',
          },
          {
            label: 'Animações na UI Thread',
            value: '60 fps',
            detail: 'Reanimated 4 com física de molas, contadores e anel SVG dinâmico',
          },
          {
            label: 'Soberania de exportação',
            value: '3 formatos',
            detail: 'Geração local de CSV (Excel), Backup JSON e Relatório Markdown',
          },
        ],
      },
    },
  },
  {
    slug: 'b2b-logistics-dashboard',
    name: 'Enterprise B2B Logistics Dashboard',
    tagline:
      'Painel logístico full-stack (React + Bun/Elysia/SQLite) para 10.000 remessas com tabela virtualizada e Kanban',
    description:
      'Plataforma analítica B2B para operação logística: KPIs em tempo real, gráficos Recharts, visão Kanban e tabela virtualizada (TanStack Virtual) de 10.000 remessas com busca, filtro, ordenação server-side e estado sincronizado na URL. Conta também com evolução full-stack na branch feat/v2-elysia-kanban: backend modular S.O.L.I.D em Bun, Elysia e Drizzle ORM (SQLite) integrado ao front-end via Hybrid Domain Gateway.',
    image: '/images/b2b-dashboard.png',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'TanStack Query',
      'TanStack Virtual',
      'Bun',
      'Elysia',
      'Drizzle ORM',
    ],
    repo: 'https://github.com/eleazar-nascimento/b2b-dashboard',
    demo: 'https://b2b-dashboard-chi-one.vercel.app',
    featured: true,
    year: '2026',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO · FRONT-END & BACK-END V2',
      title: 'Enterprise B2B Logistics Dashboard',
      subtitle:
        'Painel analítico de 10.000 remessas sem congelar o DOM + API modular Bun/Elysia/Drizzle na branch feat/v2-elysia-kanban',
      intro:
        'Dashboard B2B analítico de logística (NEXUS Logística) projetado para suportar altos volumes de dados com máxima performance usando React 19, Vite, TanStack Query e TanStack Virtual — reunindo KPIs, gráficos por status, linha do tempo de rastreio e tabela virtualizada de 10.000 registros com estado refletido na URL. Na evolução full-stack documentada na branch feat/v2-elysia-kanban, o projeto ganhou uma API modular S.O.L.I.D em Bun + Elysia + Drizzle SQLite (api/), visão operacional em Kanban e um Hybrid Domain Gateway no front-end.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Arquitetura front-end e evolução full-stack (API S.O.L.I.D + Kanban)',
        },
        {
          label: 'Entrega',
          value:
            'Dashboard analítico, tabela virtualizada, rastreio detalhado, Kanban e API Elysia + Drizzle (branch feat/v2-elysia-kanban)',
        },
        {
          label: 'Stack',
          value:
            'React 19, TypeScript, Vite, TanStack Query, TanStack Virtual, Recharts, Tailwind CSS 4 + Bun, Elysia 1.3, Drizzle SQLite',
        },
        { label: 'Período', value: '2026 · projeto autoral' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Sistemas B2B e aplicações corporativas lidam com volumes massivos de informação em tabelas de dados. O desafio não é só carregar esses dados, é entregá-los sem degradar a experiência.',
        points: [
          'Performance da UI: renderizar milhares de registros sem congelar o DOM.',
          'Compartilhamento de estado: filtros e paginação precisam refletir na URL para que gestores troquem links entre si.',
          'Gestão de cache: evitar fetches desnecessários ao servidor sem lotar o código de useEffect e useState.',
        ],
      },
      decisions: [
        {
          choice: 'Vite (SPA) em vez de Next.js (SSR/SSG)',
          why: 'Em dashboards autenticados não existe necessidade de SEO. Um SPA entrega navegação muito veloz e transições de página sem ida ao servidor.',
          pros: [
            'Bundle menor e inicialização do projeto muito rápida',
            'Sem custo de infraestrutura Node.js: dá para hospedar como estático',
          ],
          cons: [
            'Time to Interactive pode subir se o bundle crescer demais',
            'Fica de fora o ganho dos Server Components',
          ],
        },
        {
          choice: 'TanStack Query em vez de Redux ou Zustand',
          why: 'Boa parte do que chamávamos de estado global era, na verdade, estado assíncrono do servidor. Redux e Zustand resolvem bem estado de cliente (tema, modais), mas exigem muito boilerplate para dados de API.',
          pros: [
            'Cache automático por queryKey e refetch inteligente em foco e reconexão',
            'Estados de isLoading e isFetching prontos, sem controle manual',
          ],
          cons: [
            'Curva de aprendizado no começo para entender stale time e invalidação de cache',
          ],
        },
        {
          choice: 'TanStack Virtual para virtualizar a tabela',
          why: 'A listagem carrega centenas de nós na mesma página, com pacotes de até 500 linhas. DOM inflado deixa o paint da tela lento.',
          pros: [
            'Renderiza apenas o que está em tela mais uma margem de overscan',
            'Uso de memória constante, seja com 100 ou 100.000 registros',
          ],
          cons: [
            'Quebra o Ctrl+F nativo do navegador, o que torna a busca local e remota essencial',
          ],
        },
      ],
      challenges: [
        {
          title: 'Sincronizar estado assíncrono com a URL',
          challenge:
            'Controlar a tabela com useState não permitia salvar o link: ao recarregar, o usuário voltava para a página 1.',
          solution:
            'Adotei o useSearchParams do react-router-dom como única fonte de verdade. Os filtros passaram a ler e escrever na URL, a tabela reage à mudança de rota naturalmente e os links podem ser favoritados ou enviados para outros setores.',
        },
        {
          title: 'Sobrecarga de renderização no filtro de texto',
          challenge:
            'Cada tecla no input de busca alterava a URL e disparava um refetch imediato, encavalando requisições.',
          solution:
            'Implementei debounce: um estado local no input aplica o valor aos query params depois de 500ms de inatividade, disparando só a requisição final. Menos tráfego de rede e resposta de UI muito melhor.',
        },
        {
          title: 'Ordenação dinâmica server-side',
          challenge:
            'Ordenar no client-side reordenaria apenas a página atual, não o conjunto inteiro de registros.',
          solution:
            'O DataTable injeta sortField e sortOrder na URL a partir do clique no header. A API ordena o conjunto completo antes de paginar, então o maior valor exibido é o maior de toda a base, não o da página 1. O cache do React Query trata essas novas chaves sozinho.',
        },
      ],
      repositoryBranch: {
        name: 'feat/v2-elysia-kanban',
        url: 'https://github.com/eleazar-nascimento/b2b-dashboard/tree/feat/v2-elysia-kanban',
        buttonLabel: 'Backend na branch feat/v2-elysia-kanban',
        title: 'Evolução Full-Stack · API Bun + Elysia + Drizzle & Quadro Kanban',
        subtitle:
          'Arquitetura modular S.O.L.I.D em api/ (nexus-logistics-api), banco SQLite com 10.000 registros e Hybrid Gateway no front-end',
        description:
          'Na branch dedicada feat/v2-elysia-kanban, evoluí o painel para uma arquitetura full-stack completa construindo o backend nexus-logistics-api com Bun, Elysia 1.3 e Drizzle ORM sobre SQLite (WAL), além de expandir a interface com visão Kanban por etapa logística, módulo analítico dedicado e pipeline CI/CD no GitHub Actions.',
        highlights: [
          {
            title: 'Backend Modular S.O.L.I.D (Bun + Elysia + Drizzle SQLite)',
            description:
              'Organizado em 4 domínios isolados em api/src/modules/ (shipments, tracking, notifications e analytics), cada um dividido em contract, repository e service, com tratamento centralizado de erros de domínio, seed determinístico de 10.000 remessas, Biome e suíte bun test.',
          },
          {
            title: 'Hybrid Logistics Gateway & Inversão de Dependência',
            description:
              'A camada web consome contratos puros (logistics.contracts.ts) através do hybridLogisticsGateway.ts: conecta-se automaticamente à API real em Elysia quando ativa e mantém fallback transparente para o motor determinístico local no deploy estático da Vercel.',
          },
          {
            title: 'Quadro Kanban Operacional, Analytics Recharts & CI/CD',
            description:
              'Adiciona KanbanBoard.tsx para gestão visual do fluxo de cargas, AnalyticsDashboard.tsx com navegação lateral (Sidebar.tsx), testes unitários de arquitetura SOLID no front-end e workflow GitHub Actions.',
          },
        ],
      },
      metrics: {
        title: 'Metas de performance',
        note: 'Benchmarks alvo do projeto, usados para validar as técnicas aplicadas.',
        items: [
          {
            label: 'Lighthouse · Performance',
            value: '98+',
            detail: 'Code splitting do Vite e DOM enxuto por virtualização',
          },
          {
            label: 'Lighthouse · Acessibilidade',
            value: '100',
            detail: 'Semântica e navegação por teclado na tabela',
          },
          {
            label: 'Lighthouse · Best Practices',
            value: '100',
            detail: 'Sem erros de console e dependências atualizadas',
          },
          {
            label: 'Registros na tabela',
            value: '10.000',
            detail: 'Memória constante independente do volume',
          },
        ],
      },
    },
  },
  {
    slug: 'smart-fit-buscador-de-unidades',
    name: 'Smart Fit · Buscador de unidades',
    tagline: 'Busca de academias com filtro de horário resolvido no cliente',
    description:
      'Buscador das unidades da rede Smart Fit a partir de um JSON estático com 112 academias: filtro por período do treino (manhã, tarde, noite), opção de exibir unidades fechadas e a infraestrutura de cada unidade (máscara, bebedouro, vestiário) sinalizada por ícones. O trabalho de verdade está nas regras de horário: a API devolve faixas em texto livre, então existe uma camada de parser que transforma essas strings em intervalos comparáveis antes de qualquer filtro rodar.',
    image: '/images/smart-fit.png',
    tech: [
      'Next.js',
      'TypeScript',
      'SWR',
      'Tailwind CSS',
      'Radix UI',
      'NextUI',
      'Framer Motion',
    ],
    repo: 'https://github.com/eleazar-nascimento/smart-fit-test',
    demo: 'https://smart-fit-test.vercel.app',
    year: '2024',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO',
      title: 'Smart Fit · Buscador de unidades',
      subtitle:
        'Regras de horário em texto livre transformadas em filtro instantâneo',
      intro:
        'Projeto nascido de um teste técnico e trazido para o portfólio pelo que ele tem de interessante: não é sobre renderizar um JSON, é sobre modelar regras de negócio de horário que chegam como texto livre e ainda entregar uma interface instantânea e acessível. A tela lista as unidades da rede, filtra por período do treino e por status de funcionamento, e mostra a infraestrutura de cada academia.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Arquitetura e desenvolvimento front-end, do zero',
        },
        {
          label: 'Entrega',
          value:
            'Busca de unidades, filtros cruzados, carrossel de resultados e legenda de infraestrutura',
        },
        {
          label: 'Stack',
          value:
            'Next.js 14 (App Router), TypeScript, SWR, Tailwind CSS, Radix UI, NextUI, Framer Motion, Embla Carousel',
        },
        { label: 'Período', value: '2024 · origem em teste técnico' },
      ],
      problem: {
        title: 'O problema',
        description:
          'A premissa era um buscador de unidades da Smart Fit consumindo uma API estática. O desafio conceitual não era renderizar os dados, era lidar com regras de horário e filtros cruzados no lado do cliente sem perder velocidade nem acessibilidade.',
        points: [
          'Os horários chegam como texto livre: "06h às 22h", "06h30 às 08h30", "16h às 00h" e valores que nem são intervalo, como "Fechada".',
          'Saber se a unidade está aberta depende da hora do cliente, não do servidor.',
          'Os filtros se cruzam (período do treino somado a exibir ou não unidades fechadas) e precisam responder no clique.',
        ],
      },
      decisions: [
        {
          choice: 'Next.js (App Router) em vez de Vite (SPA)',
          why: 'Mesmo com os filtros vivendo no cliente, os Server Components renderizam a casca da página (header, footer, layout) e melhoram o First Contentful Paint. Só a área interativa, formulário e listagem, entra como "use client".',
          pros: [
            'FCP melhor: a estrutura chega pronta do servidor',
            'Caminho aberto para SEO se a busca virar página pública',
          ],
          cons: [
            'Hospedagem mais complexa que um SPA estático em S3',
            'Fronteira entre server e client precisa ser desenhada com cuidado',
          ],
        },
        {
          choice: 'SWR em vez de Redux ou Zustand',
          why: 'O dado principal é server state: um locations.json externo. Redux traria boilerplate desnecessário e o Zustand resolve bem estado de cliente, não cache de requisição. O SWR entrega cache, loading, erro e stale-while-revalidate de graça.',
          pros: [
            'Cache e revalidação nativos, sem useEffect de sincronização',
            'isLoading e isError prontos, hook de dados em 15 linhas',
          ],
          cons: [
            'O estado de filtro ainda precisa de uma solução própria, resolvida com Context e useMemo',
          ],
        },
        {
          choice: 'Tailwind com Radix UI e NextUI',
          why: 'O Tailwind mata o CSS global não intencional e acelera a prototipação, mas componente acessível na mão é lento de fazer. Os primitivos baseados em Radix entregam a semântica WAI-ARIA de saída, e o Framer Motion suaviza as interações.',
          pros: [
            'Acessibilidade de teclado e ARIA no radio group sem escrever do zero',
            'Estilo isolado por componente, sem vazamento de CSS',
          ],
          cons: [
            'Três dependências de UI no mesmo projeto aumentam o bundle e a superfície de manutenção',
          ],
        },
      ],
      challenges: [
        {
          title: 'Parse de horários que chegam como texto livre',
          challenge:
            'A API devolve o horário como string: "06h às 22h", "06h30 às 08h30", "16h às 00h" e, no meio disso, valores que não são intervalo nenhum, como "Fechada" ou avisos de limpeza. Comparar isso com o período escolhido pelo usuário exigia normalizar tudo primeiro.',
          solution:
            'Isolei um parser que converte a string em minutos desde a meia-noite e devolve null quando o texto não é um intervalo válido, então o dado sujo nunca chega na regra de filtro. O caso de "16h às 00h" virou regra explícita: fim menor ou igual ao início significa que a unidade fecha à meia-noite. Com os dois lados em minutos, saber se a unidade atende ao período é uma checagem de interseção de intervalos.',
        },
        {
          title: 'Filtros cruzados sem recalcular a lista a cada render',
          challenge:
            'Cada clique no radio de período ou no checkbox de unidades fechadas disparava o recálculo da lista inteira, com o risco de travar a interface conforme os filtros se acumulam.',
          solution:
            'A filtragem virou uma função pura, fora do componente, e a lista exibida ficou memoizada com useMemo, dependendo só das unidades e dos filtros ativos. O valor do Context também é memoizado, então re-render de um filho não propaga trabalho para os outros. Na prática, a resposta ao clique é instantânea.',
        },
        {
          title: 'Hydration mismatch na verificação de hora local',
          challenge:
            'O App Router renderiza o HTML no servidor primeiro. Qualquer coisa baseada em new Date().getHours() no primeiro render quebra quando o fuso da máquina do cliente difere do servidor, e o React acusa hydration mismatch.',
          solution:
            'Tudo que depende da hora local do usuário passou a rodar estritamente depois da hidratação completa no cliente, o que normaliza a experiência entre dispositivos e horários e elimina a divergência entre o HTML do servidor e o primeiro render do navegador.',
        },
      ],
      metrics: {
        title: 'Metas de qualidade',
        note: 'Alvos que guiaram as decisões técnicas do projeto.',
        items: [
          {
            label: 'Lighthouse · Performance',
            value: '90+',
            detail: 'next/font elimina layout shift nos Core Web Vitals',
          },
          {
            label: 'Unidades processadas',
            value: '112',
            detail: 'Filtro cruzado resolvido no cliente, sem ida ao servidor',
          },
          {
            label: 'Regra de negócio isolada',
            value: '100%',
            detail: 'Parser e filtro são funções puras, fora dos componentes',
          },
        ],
      },
    },
  },
  {
    slug: 'quiz-estilo-de-apego',
    name: 'Quiz de Estilo de Apego',
    tagline: 'Questionário que revela como você se conecta nos relacionamentos',
    description:
      'Aplicação interativa que identifica o estilo de apego do usuário — seguro, ansioso, evitativo ou desorganizado — com base na Teoria do Apego de Bowlby e Ainsworth, entregando uma análise com pontos fortes e caminhos de crescimento. Interface em glassmorphism, suporte a português e inglês, e regras isoladas em hooks próprios (useQuizLogic, useQuizData e useLocalization) para manter as telas simples.',
    image: '/images/quiz-app.png',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'i18n'],
    repo: 'https://github.com/eleazar-nascimento/quiz-app',
    demo: 'https://quiz-app-chi-drab-27.vercel.app',
    featured: true,
    year: '2025',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO',
      title: 'Quiz de Estilo de Apego',
      subtitle:
        'Motor de pontuação multidimensional e internacionalização sem dependências',
      intro:
        'Questionário psicológico interativo baseado na Teoria do Apego de John Bowlby e Mary Ainsworth para identificar o perfil relacional do usuário entre quatro dimensões: seguro, ansioso, evitativo e desorganizado. Mais do que desenhar telas de perguntas, o foco do projeto foi desacoplar o motor de pontuação ponderada, a máquina de estados e a internacionalização em hooks puros, mantendo os componentes visuais enxutos e previsíveis.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Arquitetura, design de interface e desenvolvimento front-end',
        },
        {
          label: 'Entrega',
          value:
            'Fluxo completo do quiz, motor de pontuação ponderada, i18n (pt-BR/en-US) e diagnóstico',
        },
        {
          label: 'Stack',
          value:
            'React 19, TypeScript, Vite, Tailwind CSS 4, Lucide Icons, Custom Hooks',
        },
        { label: 'Período', value: '2025 · projeto próprio' },
      ],
      problem: {
        title: 'O problema',
        description:
          'A premissa era construir uma jornada guiada de autoconhecimento com feedback visual de progresso e resultado detalhado. O desafio técnico não estava em exibir perguntas na tela, mas em modelar a pontuação psicológica e controlar transições animadas sem acoplar regra de negócio ao JSX.',
        points: [
          'Uma resposta não é binária ("certo ou errado"): a mesma escolha pode somar peso primário em um estilo de apego e peso secundário em outro.',
          'Trocas de pergunta animadas abrem brecha para cliques duplos de usuários rápidos, o que pode pular etapas ou corromper o cálculo final.',
          'A interface precisava adaptar o idioma automaticamente ao navegador (pt-BR ou en-US) sem inflar o bundle com bibliotecas pesadas de i18n.',
        ],
      },
      decisions: [
        {
          choice: 'Vite (SPA) em vez de Next.js (SSR/SSG)',
          why: 'Um quiz interativo acontece inteiro no cliente, em transições instantâneas entre boas-vindas, perguntas e diagnóstico. O Vite entrega um bundle leve, HMR imediato e nenhuma sobrecarga de hidratação.',
          pros: [
            'Latência zero entre etapas do questionário, tudo roda em memória',
            'Deploy estático simples em CDN/Vercel, sem custo de servidor',
          ],
          cons: [
            'Abre mão de Server Components e geração de páginas dinâmicas no servidor',
            'Exige cuidado com o tamanho do bundle conforme os dicionários de idioma crescem',
          ],
        },
        {
          choice: 'Custom Hooks especializados em vez de Redux ou Zustand',
          why: 'Colocar um gerenciador de estado global no fluxo linear de um quiz seria overengineering. Separei as responsabilidades em três hooks dedicados: useQuizLogic (máquina de estados e cálculo), useQuizData (perguntas, pesos e perfis) e useLocalization (idioma).',
          pros: [
            'Componentes visuais recebem apenas dados prontos e callbacks, sem regra espalhada',
            'Fácil testar e calibrar pesos das respostas sem tocar na interface',
          ],
          cons: [
            'Se o estado precisasse ser compartilhado entre rotas distantes, exigiria elevar para Context ou store',
          ],
        },
        {
          choice: 'Tailwind CSS 4 e Glassmorphism em componentes próprios',
          why: 'Um produto voltado a psicologia e autoconhecimento pede uma estética acolhedora. Com o Tailwind v4 construí os primitivos visuais (ActionButton, OptionButton e ProgressBar) com backdrop-blur, gradientes translúcidos e micro-interações sem sair do CSS utilitário.',
          pros: [
            'CSS final mínimo e design consistente entre boas-vindas, perguntas e resultado',
            'Controle total das animações de transição sem depender de biblioteca de UI externa',
          ],
          cons: [
            'Efeitos de backdrop-blur exigem parcimônia para não pesar em aparelhos móveis mais simples',
          ],
        },
      ],
      challenges: [
        {
          title: 'Motor de pontuação multidimensional ponderado',
          challenge:
            'Em um teste baseado na Teoria do Apego, uma única resposta comportamental pode refletir traços de mais de um perfil ao mesmo tempo (por exemplo, 3 pontos em evitativo e 2 em desorganizado). Um contador simples por opção não daria conta dessa nuance.',
          solution:
            'Modelei cada alternativa com um vetor de pesos para as quatro dimensões ({ secure, anxious, avoidant, fearful }). Ao final do fluxo, o useQuizLogic reduz a matriz de respostas acumulando os pesos de cada eixo e resolve o perfil dominante de forma determinística em uma única passagem O(N), permitindo ajustar a calibragem do teste só nos dados.',
        },
        {
          title: 'Internacionalização (i18n) zero-dependency com fallback',
          challenge:
            'Bibliotecas completas de internacionalização adicionam um peso desproporcional ao pacote final quando a aplicação só precisa detectar o idioma do navegador e traduzir chaves diretas entre português e inglês.',
          solution:
            'Construí o hook useLocalization lendo navigator.languages do navegador: ele tenta o match exato (como pt-BR), cai para o prefixo da língua (como en-GB para en-US) e mantém fallback seguro para pt-BR se alguma chave faltar. O resultado é suporte bilíngue instantâneo com zero kilobytes de dependências externas.',
        },
        {
          title: 'Sincronização de transições e bloqueio de clique duplo',
          challenge:
            'Entre uma pergunta e outra existe uma transição visual de saída e entrada de 300ms. Durante essa janela, cliques repetidos na mesma opção avançavam o índice mais de uma vez e distorciam a pontuação.',
          solution:
            'Acoplei uma trava reativa (isAnimating) ao ciclo de transição dentro do useQuizLogic. Assim que a resposta é registrada, os botões de opção ficam desabilitados até a animação de scale e opacidade terminar e a próxima pergunta estar pronta em tela.',
        },
      ],
      metrics: {
        title: 'Metas de qualidade',
        note: 'Alvos que guiaram as decisões técnicas do projeto.',
        items: [
          {
            label: 'Lighthouse · Performance',
            value: '90+',
            detail: 'Bundle enxuto no Vite e zero bloqueio de renderização',
          },
          {
            label: 'Dependências de i18n',
            value: '0 KB',
            detail: 'Detecção de idioma e fallback escritos com API nativa',
          },
          {
            label: 'Dimensões avaliadas',
            value: '4',
            detail: 'Pesos combinados entre seguro, ansioso, evitativo e desorganizado',
          },
          {
            label: 'Regra de negócio isolada',
            value: '100%',
            detail: 'Estado, dados e tradução separados em 3 hooks fora do JSX',
          },
        ],
      },
    },
  },
  {
    slug: 'moveit',
    name: 'move.it',
    tagline: 'Pomodoro gamificado para quem passa o dia no computador',
    description:
      'App de produtividade que une a técnica Pomodoro a um sistema de níveis: cada ciclo de 20 minutos termina em um desafio de alongamento ou descanso visual que rende XP e faz o usuário subir de level. Estado global com Context API, progresso salvo em cookies para não perder o avanço e notificação nativa do navegador com som ao fim do ciclo.',
    image: '/images/moveit.png',
    tech: ['React', 'Next.js', 'TypeScript', 'Context API', 'CSS Modules'],
    repo: 'https://github.com/eleazar-nascimento/moveit-next',
    demo: 'https://moveit-next-two-amber.vercel.app',
    year: '2021',
    caseStudy: {
      eyebrow: 'ESTUDO DE CASO',
      title: 'move.it · Pomodoro gamificado',
      subtitle:
        'Ciclos de foco com progressão de RPG, contextos isolados e sessão hidratada no servidor',
      intro:
        'Aplicação web que une a técnica Pomodoro a mecânicas de gamificação de RPG para combater o sedentarismo e a fadiga visual de quem trabalha horas em frente ao computador. A cada ciclo concluído, o usuário desbloqueia um exercício curto para o corpo ou para os olhos, acumula pontos de experiência (XP) em uma curva de progressão quadrática e sobe de nível com o progresso persistido via SSR.',
      facts: [
        {
          label: 'Meu papel',
          value: 'Arquitetura e desenvolvimento front-end',
        },
        {
          label: 'Entrega',
          value:
            'Cronômetro Pomodoro, motor de XP e níveis, notificações nativas e persistência SSR',
        },
        {
          label: 'Stack',
          value:
            'Next.js (Pages Router / SSR), React, TypeScript, Context API, js-cookie, CSS Modules',
        },
        { label: 'Período', value: '2021 · evolução da NLW Rocketseat' },
      ],
      problem: {
        title: 'O problema',
        description:
          'Cronômetros Pomodoro tradicionais avisam quando o tempo de foco termina, mas não dizem o que fazer na pausa nem criam recompensa imediata pelo cuidado ergonômico. Do lado técnico, transformar esse ciclo em um jogo no navegador traz desafios claros de estado e renderização.',
        points: [
          'Persistir nível e XP sem causar flash de conteúdo desatualizado (Nível 1 / 0 XP) durante o carregamento inicial da página.',
          'Atualizar o cronômetro a cada segundo sem forçar a re-renderização do perfil, da barra de experiência e do card de desafios.',
          'Avisar o usuário que o ciclo acabou mesmo quando ele está focado em outra aba ou janela do sistema operacional.',
        ],
      },
      decisions: [
        {
          choice: 'Cookies HTTP + Next.js SSR em vez de localStorage',
          why: 'Se o progresso ficasse no localStorage, o servidor Next.js não teria acesso aos dados na primeira resposta e renderizaria a tela zerada até a hidratação no cliente. Com js-cookie e getServerSideProps, o HTML já chega do servidor no nível e XP reais do usuário.',
          pros: [
            'Zero layout shift ou flash de estado inicial desatualizado ao abrir o app',
            'Sincronia imediata entre o que o servidor renderiza e o que o cliente hidrata',
          ],
          cons: [
            'Exige SSR a cada requisição da página em vez de geração 100% estática',
            'Limite de tamanho dos cookies (4 KB), suficiente apenas para metadados leves de progresso',
          ],
        },
        {
          choice: 'Dois Contexts separados em vez de um estado global único',
          why: 'O cronômetro muda de estado a cada 1 segundo. Se o tempo vivesse no mesmo Context que o perfil e a barra de XP, a árvore inteira re-renderizaria a cada tick. Dividi o estado em ChallengesContext (gamificação) e CountdownContext (tempo).',
          pros: [
            'Apenas o visor do cronômetro e o botão de controle re-renderizam a cada segundo',
            'Separação limpa entre o domínio de gamificação e o domínio de contagem regressiva',
          ],
          cons: [
            'Exige orquestrar a comunicação entre os dois contextos quando o tempo chega a zero',
          ],
        },
        {
          choice: 'CSS Modules com escala fluida em rem',
          why: 'Para manter o bundle enxuto e sem dependências de runtime CSS-in-JS, adotei CSS Modules nativo do Next.js combinado a variáveis CSS globais e tipografia responsiva (16px no desktop, 15px em tablets e 14px no mobile).',
          pros: [
            'Escopo de classes garantido em build time sem custo de JavaScript no cliente',
            'Toda a interface escala proporcionalmente apenas ajustando o font-size raiz por media query',
          ],
          cons: [
            'Estados visuais dinâmicos exigem composição manual de classes nos componentes',
          ],
        },
      ],
      challenges: [
        {
          title: 'Curva de progressão quadrática e carry-over de XP',
          challenge:
            'Em um sistema de níveis, subir de level não pode ter custo fixo nem desperdiçar o excedente de pontos quando um desafio entrega mais XP do que faltava para fechar a barra.',
          solution:
            'Modelei a meta de cada nível com uma função quadrática inspirada em RPGs, onde o próximo nível exige ((level + 1) * 4)² de XP (64 xp no nível 1, 144 xp no nível 2, e assim por diante). Quando o desafio concluído ultrapassa a meta, o completeChallenge subtrai o teto do nível atual, preserva a sobra (carry-over) para o novo nível e dispara o modal de conquista.',
        },
        {
          title: 'Notificação multimodal em segundo plano (Web Notifications + Áudio)',
          challenge:
            'Durante um bloco de foco, o desenvolvedor está no editor de código ou em outra aba do navegador; uma mudança apenas visual na página passaria despercebida ao fim do ciclo.',
          solution:
            'Solicitei permissão na Web Notification API logo na montagem do contexto e combinei dois canais de saída quando o contador chega a zero: o disparo sonoro via HTMLAudioElement (/notification.mp3) e a notificação nativa do sistema operacional informando o valor em XP do desafio sorteado.',
        },
        {
          title: 'Cancelamento limpo do timer ao abandonar ciclo',
          challenge:
            'O decremento do relógio usa setTimeout encadeado no useEffect. Quando o usuário clicava em "Abandonar ciclo", o timeout agendado para o segundo seguinte continuava vivo e ainda descontava mais 1 segundo ou disparava efeitos colaterais.',
          solution:
            'Armazenei a referência do timer ativo em uma variável de controle (countdownTimeout) e chamei clearTimeout imediatamente na ação de reset, restaurando o estado inicial sem vazamento de execução assíncrona.',
        },
      ],
      metrics: {
        title: 'Metas de qualidade',
        note: 'Números e garantias técnicas da implementação.',
        items: [
          {
            label: 'Flash de hidratação',
            value: '0',
            detail: 'Nível, XP e desafios lidos nos cookies via getServerSideProps',
          },
          {
            label: 'Catálogo ergonômico',
            value: '12',
            detail: '9 exercícios corporais e 3 visuais com recompensas de 50 a 140 XP',
          },
          {
            label: 'Contextos isolados',
            value: '2',
            detail: 'Tick de 1s do relógio isolado da barra de XP e do perfil',
          },
          {
            label: 'Curva de evolução',
            value: '((L+1)×4)²',
            detail: 'Progressão quadrática de RPG com carry-over de experiência',
          },
        ],
      },
    },
  },
]

// ---------------------------------------------------------------------------
// Contato
// ---------------------------------------------------------------------------

export const socials: Social[] = [
  {
    label: 'GitHub',
    display: 'github.com/eleazar-nascimento',
    href: 'https://github.com/eleazar-nascimento',
    icon: 'Github',
  },
  {
    label: 'LinkedIn',
    display: 'in/eleazar-da-silva-nascimento',
    href: 'https://www.linkedin.com/in/eleazar-da-silva-nascimento-ba033816b',
    icon: 'Linkedin',
  },
  {
    label: 'E-mail',
    display: 'eleazar.nascimento@gmail.com',
    href: 'mailto:eleazar.nascimento@gmail.com',
    icon: 'Mail',
  },
  {
    label: 'WhatsApp',
    display: '(27) 99733-9162',
    href: 'https://wa.me/5527997339162',
    icon: 'PhoneCall',
  },
]

/** Ids usados nas âncoras da navbar. Mantenha em sincronia com as seções. */
export const sectionIds = {
  hero: 'inicio',
  about: 'sobre',
  projects: 'projetos',
  services: 'servicos',
  skills: 'habilidades',
  contact: 'contato',
} as const

export const navLinks = [
  { label: 'SOBRE', href: `#${sectionIds.about}`, id: sectionIds.about },
  { label: 'PROJETOS', href: `#${sectionIds.projects}`, id: sectionIds.projects },
  { label: 'SERVIÇOS', href: `#${sectionIds.services}`, id: sectionIds.services },
  { label: 'HABILIDADES', href: `#${sectionIds.skills}`, id: sectionIds.skills },
  { label: 'CONTATO', href: `#${sectionIds.contact}`, id: sectionIds.contact },
]

export const portfolioDataPt: PortfolioData = {
  profile,
  about,
  experiences,
  education,
  certifications,
  languages,
  skillGroups,
  services,
  projects,
  socials,
}
