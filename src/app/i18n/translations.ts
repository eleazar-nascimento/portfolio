export type Locale = 'pt' | 'en'

export type UITranslations = {
  nav: {
    work: string
    play: string
    about: string
    resume: string
    openMenu: string
    closeMenu: string
    toggleTheme: string
    switchLanguageLabel: string
  }
  home: {
    heroGreetingPrefix: string
    heroRoleHighlight: string
    heroGreetingSuffix: string
    heroRoleCurrentPrefix: string
    heroRoleExPrefix: string
    heroRoleAnd: string
    heroArchitectureLine: string
    heroPostgradPrefix: string
    heroPostgradHighlight: string
    caseStudyBadge: string
    readCaseStudy: string
    projectScreenshotAlt: (name: string) => string
    viewAllOnGithub: string
  }
  play: {
    title: string
    description: string
  }
  about: {
    pageTitle: string
    languagesTitle: string
    experienceTitle: string
    skillsTitle: string
    servicesTitle: string
    servicesSubtitle: string
    educationTitle: string
    ongoingBadge: string
    certificationsTitle: string
  }
  resume: {
    pageTitle: string
    educationTitle: string
    skillsTitle: string
    certificationsTitle: string
    experienceTitle: string
    defaultCountry: string
    printButton: string
  }
  caseStudy: {
    backToProjects: string
    viewLiveApp: string
    sourceOnGithub: string
    projectInterfaceAlt: (name: string) => string
    overviewTitle: string
    architecturalDecisionsTitle: string
    architecturalDecisionsSubtitle: string
    technicalChallengesTitle: string
    challengeLabel: string
    solutionLabel: string
    openLiveLandingPage: string
    openBranchOnGithub: (branch: string) => string
    allProjects: string
    nextCaseStudy: (name: string) => string
  }
  footer: {
    heading: string
    fastReply: string
    builtWith: (year: number, name: string) => string
  }
  projectCard: {
    viewOnline: string
    code: string
  }
}

export const uiTranslations: Record<Locale, UITranslations> = {
  pt: {
    nav: {
      work: 'Projetos',
      play: 'Play',
      about: 'Sobre',
      resume: 'Currículo',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      toggleTheme: 'Alternar entre tema claro e escuro',
      switchLanguageLabel: 'Selecionar idioma da página',
    },
    home: {
      heroGreetingPrefix: 'Olá, sou Eleazar, um ',
      heroRoleHighlight: 'desenvolvedor front-end',
      heroGreetingSuffix: ' focado em interfaces que escalam.',
      heroRoleCurrentPrefix: 'Frontend Engineer na ',
      heroRoleExPrefix: ' ex- ',
      heroRoleAnd: ' e ',
      heroArchitectureLine: 'Clean Architecture, S.O.L.I.D e React desde 2020',
      heroPostgradPrefix: 'Pós-graduando em ',
      heroPostgradHighlight: 'Engenharia de IA Aplicada',
      caseStudyBadge: 'Estudo de caso',
      readCaseStudy: 'Ler o estudo de caso',
      projectScreenshotAlt: (name) => `Captura de tela do projeto ${name}`,
      viewAllOnGithub: 'Ver todos no GitHub →',
    },
    play: {
      title: 'Play',
      description:
        'Projetos pessoais, experimentos e side projects. Construções onde testo ideias novas, exploro tecnologias diferentes e me divirto codando sem compromisso de prazo.',
    },
    about: {
      pageTitle: 'Sobre',
      languagesTitle: 'Idiomas',
      experienceTitle: 'Experiência',
      skillsTitle: 'Habilidades',
      servicesTitle: 'Serviços',
      servicesSubtitle: 'Como posso ajudar no seu próximo projeto',
      educationTitle: 'Formação',
      ongoingBadge: 'em andamento',
      certificationsTitle: 'Certificações',
    },
    resume: {
      pageTitle: 'Currículo',
      educationTitle: 'Formação',
      skillsTitle: 'Skills',
      certificationsTitle: 'Certificações',
      experienceTitle: 'Experiência',
      defaultCountry: 'Brasil',
      printButton: 'Imprimir / Salvar como PDF',
    },
    caseStudy: {
      backToProjects: 'Voltar para os projetos',
      viewLiveApp: 'Ver aplicação',
      sourceOnGithub: 'Código no GitHub',
      projectInterfaceAlt: (name) => `Interface do projeto ${name}`,
      overviewTitle: 'Visão geral',
      architecturalDecisionsTitle: 'Decisões arquiteturais',
      architecturalDecisionsSubtitle:
        'Cada escolha com os dois lados da moeda',
      technicalChallengesTitle: 'Desafios técnicos enfrentados',
      challengeLabel: 'O desafio: ',
      solutionLabel: 'A solução: ',
      openLiveLandingPage: 'Abrir Landing Page ao vivo',
      openBranchOnGithub: (branch) => `Ver branch ${branch} no GitHub`,
      allProjects: 'Todos os projetos',
      nextCaseStudy: (name) => `Próximo estudo de caso: ${name}`,
    },
    footer: {
      heading: 'Vamos trabalhar juntos!',
      fastReply: 'Respondo rápido via e-mail ou WhatsApp.',
      builtWith: (year, name) =>
        `© ${year} ${name}. Feito com Next.js e Tailwind CSS.`,
    },
    projectCard: {
      viewOnline: 'Ver online',
      code: 'Código',
    },
  },
  en: {
    nav: {
      work: 'Work',
      play: 'Play',
      about: 'About',
      resume: 'Resume',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toggleTheme: 'Toggle between light and dark theme',
      switchLanguageLabel: 'Select page language',
    },
    home: {
      heroGreetingPrefix: "Hi, I'm Eleazar, a ",
      heroRoleHighlight: 'front-end developer',
      heroGreetingSuffix: ' focused on interfaces that scale.',
      heroRoleCurrentPrefix: 'Frontend Engineer at ',
      heroRoleExPrefix: ', ex-',
      heroRoleAnd: ' and ',
      heroArchitectureLine:
        'Clean Architecture, S.O.L.I.D, and React since 2020',
      heroPostgradPrefix: 'Postgraduate student in ',
      heroPostgradHighlight: 'Applied AI Engineering',
      caseStudyBadge: 'Case study',
      readCaseStudy: 'Read case study',
      projectScreenshotAlt: (name) => `Screenshot of ${name}`,
      viewAllOnGithub: 'View all on GitHub →',
    },
    play: {
      title: 'Play',
      description:
        'Personal projects, experiments, and side projects. Builds where I test new ideas, explore different technologies, and have fun coding without deadline pressure.',
    },
    about: {
      pageTitle: 'About',
      languagesTitle: 'Languages',
      experienceTitle: 'Experience',
      skillsTitle: 'Skills',
      servicesTitle: 'Services',
      servicesSubtitle: 'How I can help on your next project',
      educationTitle: 'Education',
      ongoingBadge: 'in progress',
      certificationsTitle: 'Certifications',
    },
    resume: {
      pageTitle: 'Resume',
      educationTitle: 'Education',
      skillsTitle: 'Skills',
      certificationsTitle: 'Certifications',
      experienceTitle: 'Experience',
      defaultCountry: 'Brazil',
      printButton: 'Print / Save as PDF',
    },
    caseStudy: {
      backToProjects: 'Back to projects',
      viewLiveApp: 'View live app',
      sourceOnGithub: 'Source on GitHub',
      projectInterfaceAlt: (name) => `Interface of ${name}`,
      overviewTitle: 'Overview',
      architecturalDecisionsTitle: 'Architectural decisions',
      architecturalDecisionsSubtitle:
        'Every choice with both sides of the coin',
      technicalChallengesTitle: 'Technical challenges faced',
      challengeLabel: 'The challenge: ',
      solutionLabel: 'The solution: ',
      openLiveLandingPage: 'Open live Landing Page',
      openBranchOnGithub: (branch) => `View ${branch} branch on GitHub`,
      allProjects: 'All projects',
      nextCaseStudy: (name) => `Next case study: ${name}`,
    },
    footer: {
      heading: "Let's work together!",
      fastReply: 'Fast replies via email or WhatsApp.',
      builtWith: (year, name) =>
        `© ${year} ${name}. Built with Next.js and Tailwind CSS.`,
    },
    projectCard: {
      viewOnline: 'Live demo',
      code: 'Code',
    },
  },
}
