import type { Language } from '../context/LanguageContext';
import type { MissionStatus } from '../data/missions';
import type { ProjectCategory } from '../types/project';

export interface MilestoneCopy {
  id: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface MissionTranslation {
  code: string;
  title: string;
  shortTitle: string;
  statusLabel: string;
  period: string;
  objective: string;
  architecture: string[];
  delivery: string;
  actionLabel: string;
}

export interface ProjectTranslation {
  tagline: string;
  description: string;
  iframeBlockedReason?: string;
}

export const UI_COPY = {
  pt: {
    navbar: {
      brandAlt: 'Logo João Paulo Gomes',
      about: 'Sobre',
      journey: 'Jornada',
      projects: 'Projetos',
      skills: 'Habilidades',
      metrics: 'Métricas',
      certificates: 'Certificados',
      contact: 'Contato',
      copyEmailTitle: 'Copiar',
      copied: 'Copiado!',
      email: 'E-mail',
      langToggleLabel: 'Alternar idioma para inglês',
      themeToggleToDark: 'Ativar modo escuro',
      themeToggleToLight: 'Ativar modo claro',
      aiTrigger: '✦ IA',
      cmdPaletteAria: 'Abrir paleta de comandos (Ctrl+K)',
    },
    hero: {
      badge: 'Disponível para oportunidades · Belém, PA (UTC-3)',
      headline: 'Construo sistemas de dados e produtos web que rodam em produção.',
      subtitleLead: 'Sou',
      subtitleMid: ', Desenvolvedor Full-Stack, Back-End e Engenheiro de Dados. Tenho mais de 1,5 ano de experiência prática na',
      subtitleEnd:
        'construindo pipelines para 972 escolas estaduais e sistemas GovTech, além de produtos web completos, automações com IA e formação em ADS na UNAMA.',
      primaryCta: 'Explorar projetos',
      secondaryCta: 'Baixar Currículo PDF',
      portraitAlt: 'Retrato de João Paulo Gomes',
      metrics: {
        schools: 'ESCOLAS IMPACTADAS (SEDUC-PA)',
        commits: 'COMMITS EM PRODUÇÃO NO GITHUB',
        certificates: 'CERTIFICAÇÕES TÉCNICAS',
        years: 'ANOS EM SISTEMAS REAIS',
      },
      terminalPrefix: '> Olá, seja bem-vindo(a) · Sessão ativa',
      greetingPrefix: 'Eu sou o',
      subtitle:
        'Desenvolvedor Full-Stack & Dados — construindo sistemas web, APIs e pipelines em produção.',
      description:
        'Estudante de Análise e Desenvolvimento de Sistemas na UNAMA e estagiário de TI na SEDUC-PA. Aqui você pode acompanhar minha trajetória como uma jornada de desafios técnicos reais e testar meus projetos rodando ao vivo.',
      secondaryShowcaseCta: 'Explorar vitrine ao vivo',
    },
    heroCoreSequence: {
      eyebrow: '// NÚCLEO DE ENGENHARIA',
      heading: 'Arquitetura modular construída camada por camada.',
      subtitle:
        'Do pipeline de dados em Python e SQL à interface web em produção — cada placa se encaixa com precisão determinística.',
      scrollHint: 'Role para montar o núcleo',
      frameLabel: 'QUADRO',
    },
    devCard: {
      headerTag: 'PERFIL // OPERADOR',
      ageUnit: 'LVL',
      roleTag: 'FULL-STACK',
      locationTag: 'BELÉM · PA',
      orgTag: 'SEDUC-PA',
      classLine: 'Classe: Full-Stack & Dados · ADS UNAMA',
      statTitles: {
        PRJ: 'Projetos em produção',
        CRT: 'Certificados verificados',
        EXP: 'Experiência na SEDUC-PA',
        CMT: 'Commits históricos',
        REP: 'Repositórios no GitHub',
        ADS: 'Formação UNAMA',
      },
      yearsSuffix: 'A',
      githubMetricsLink: 'Ver métricas no GitHub',
      resumeLink: 'Currículo PDF',
    },
    about: {
      heading: 'Sobre',
      bioParagraph1Prefix: 'Tenho',
      bioParagraph1Suffix:
        'anos, moro em Belém (PA) e curso Análise e Desenvolvimento de Sistemas na UNAMA. Atuo na SAGEP/SEDUC-PA construindo pipelines em Python, auditorias de dados e sistemas internos para a rede estadual — transformando planilhas complexas em software confiável.',
      bioParagraph2:
        'Fora do estágio, desenvolvo aplicações completas do banco de dados à interface — de plataformas de delivery com impressão automática de pedidos a painéis públicos com indicadores de quase mil escolas. Meu foco principal está em back-end com Node.js, Python e PostgreSQL, evoluindo continuamente em arquitetura Full-Stack.',
      experience: {
        role: 'Estagiário de TI',
        label: 'Experiência',
        activeBadge: 'Ativo',
        organization: 'Secretaria Estadual de Educação do Pará (SEDUC-PA)',
        periodLabel: 'jul. de 2025 – o momento',
        location: 'Belém, Pará, Brasil',
        highlights: [
          'Desenvolvimento dos sistemas Resultados e Bonificação Escolar (pipeline ETL e portal para 972 escolas nas 12 Regiões de Integração do Pará) e Gestão de Designações (vínculos, desvios de lotação e equipes gestoras nos módulos Escolar, DRE e Sede).',
          'Atuação em estudos técnicos e auditorias estratégicas da rede estadual, incluindo o estudo de complexidade de gestão escolar (2025–2026) e a auditoria de dados do Precatório do FUNDEF.',
          'Automação de rotinas administrativas e integração entre planilhas corporativas e bancos relacionais PostgreSQL na SAGEP.',
        ],
        viewProjectsCta: 'Ver projetos da SEDUC →',
      },
      education: {
        institution: 'UNAMA — Universidade da Amazônia',
        label: 'Formação',
        period: '2024 – 2027',
        courseLine: 'Análise e Desenvolvimento de Sistemas · Tecnologia da Informação',
        degreeType: 'Ensino Superior Tecnólogo',
        focus: [
          'Desenvolvimento Back-end & Arquitetura Web',
          'Modelagem de Dados & SQL',
          'Redes de Computadores & Segurança',
        ],
      },
      availability: {
        eyebrow: '// DISPONIBILIDADE',
        statusMain: 'Disponível · Vagas Jr',
        statusSub: 'Remoto ou Belém, PA',
        focusLabel: 'Foco atual',
        focusValue: 'Back-End · Full-Stack · Dados',
        stackLabel: 'Stack principal',
        stackValue: 'Python · TypeScript · Rust · PostgreSQL',
      },
    },
    milestones: {
      eyebrow: 'Marcos & Eventos',
      items: [
        {
          id: 'hackathon-unama',
          date: 'Out/2026',
          title: 'Hackathon UNAMA 2026',
          summary: 'Capitão de equipe e entrega do MVP SYNAPSE AI (FastAPI, n8n, PostgreSQL).',
          image: '/events/hackathon-unama.webp',
          imageAlt: 'Equipe no auditório durante o Hackathon UNAMA 2026',
        },
        {
          id: 'apresentacao-sgep',
          date: 'Jun/2026',
          title: 'Apresentação SGEP (SEDUC-PA)',
          summary: 'Painel de Inteligência Educacional com base INEP 2023–2025 e mapa Leaflet.',
          image: '/events/apresentacao-sgep.png',
          imageAlt: 'Mapa editorial coroplético do Pará representando o painel SGEP na SEDUC-PA',
        },
        {
          id: 'cop30-belem',
          date: 'Nov/2025',
          title: 'COP30 Brasil Amazônia (Belém, PA)',
          summary: 'Participação em painéis e exposições de tecnologia e sustentabilidade.',
          image: '/events/cop30-belem.webp',
          imageAlt: 'Apresentação de projeto na UNAMA durante a agenda da COP30 em Belém',
        },
      ] as MilestoneCopy[],
    },
    journey: {
      heading: 'Jornada de Desafios',
      subtitle:
        'Cada sistema em produção nasceu de um problema real. Selecione uma missão para inspecionar o desafio, a arquitetura e o resultado.',
      objectiveTitle: 'Objetivo / Problema Real',
      architectureTitle: 'Arquitetura & Decisões Técnicas',
      stackTitle: 'Stack Equipada',
      deliveryTitle: 'Entrega em Produção',
      repoButton: 'Ver repositório',
      statusLabels: {
        CONCLUÍDA: 'CONCLUÍDA',
        'EM OPERAÇÃO': 'EM OPERAÇÃO',
        'DESAFIO ATUAL': 'DESAFIO ATUAL',
      } as Record<MissionStatus, string>,
    },
    projects: {
      heading: 'Projetos',
      subtitle: 'Clique na capa para testar a interface em Desktop, Tablet ou Mobile.',
      showingPrefix: 'Exibindo',
      showingMiddle: 'de',
      searchPlaceholder: 'Filtrar por nome ou tecnologia...',
      searchAriaLabel: 'Filtrar projetos por nome ou tecnologia',
      clearSearchAria: 'Limpar busca',
      showLess: 'Mostrar menos',
      showAllPrefix: 'Ver todos os projetos',
      emptyTitle: 'Nenhum projeto encontrado',
      emptyDescription:
        'Não há projetos correspondentes aos filtros atuais. Tente buscar por outra tecnologia ou limpar os filtros.',
      clearFilters: 'Limpar filtros',
      categories: {
        Todos: 'Todos',
        'Full-Stack': 'Full-Stack',
        'Front-end': 'Front-end',
        'Dados & BI': 'Dados & BI',
      } as Record<'Todos' | ProjectCategory, string>,
      card: {
        liveBadge: 'Ao vivo',
        enterpriseBadge: 'Corporativo',
        livePreviewButton: 'Preview ao vivo',
        architectureButton: 'Ver arquitetura',
        codeButton: 'Código',
        privateRepoBadge: 'Código privado',
        privateRepoTitle: 'Repositório privado',
        coverAriaPrefix: 'Abrir preview ao vivo de',
        coverCaseAriaPrefix: 'Abrir estudo de caso de',
      },
      caseStudy: {
        eyebrow: 'CORPORATIVO · ESTUDO DE CASO',
        problemTitle: 'Problema Real & Contexto',
        architectureTitle: 'Camadas & Fluxo Técnico',
        highlightsTitle: 'Decisões de Engenharia',
        stackTitle: 'Stack Utilizada',
        deliveryTitle: 'Impacto & Entrega',
        closeAria: 'Fechar estudo de caso',
        closeButton: 'Fechar',
        privacyNote: 'Por conformidade e segurança institucional (LGPD), o repositório e os acessos internos permanecem privados.',
      },
      modal: {
        closeAria: 'Fechar preview',
        reloadAria: 'Recarregar iframe',
        openNewTab: 'Abrir em nova aba',
        loadingText: 'Carregando aplicativo ao vivo...',
        slowLoadText: 'Se o carregamento demorar ou for bloqueado, abra em uma nova aba.',
        blockedTitle: 'Preview bloqueado por política de segurança',
        blockedFallback:
          'Este aplicativo impede exibição em iframe por cabeçalho de segurança (X-Frame-Options).',
        privateRepo: 'Código privado',
        repository: 'Repositório',
      },
    },
    metrics: {
      skillsHeading: 'Habilidades',
      skillAreas: [
        {
          title: 'Back-end & APIs',
          description: 'Construção de APIs REST, regras de negócio, autenticação e persistência.',
        },
        {
          title: 'Dados, SQL & Automação',
          description: 'Extração, limpeza, auditoria de bases e painéis orientados a decisão.',
        },
        {
          title: 'Front-end & UI',
          description: 'Interfaces responsivas, acessíveis e componentizadas.',
        },
        {
          title: 'Redes, Infra & Entrega',
          description: 'Fundamentos de redes, segurança operacional e deploy em nuvem.',
        },
      ],
      githubHeading: 'GitHub',
      consolidatedPrefix: 'Consolidado da conta',
      updatedAt: 'Atualizado em',
      syncedLive: 'Sincronizado ao vivo',
      viewProfile: 'Ver perfil',
      kpis: {
        commitsLabel: 'Commits históricos',
        commitsDetailSuffix: 'commits em',
        reposLabel: 'Repositórios',
        reposPublic: 'públicos',
        reposPrivate: 'privados',
        contribsLabel: 'Contribuições totais',
        contribsDetail: 'nos últimos 12 meses',
        streakLabel: 'Maior sequência',
        streakUnit: 'dias',
        streakPeakPrefix: 'Pico de',
        streakPeakIn: 'em',
      },
      monthlyTitle: 'Contribuições por mês (últimos 12 meses)',
      activeDaysSuffix: 'dias ativos no período',
      total12m: 'Total 12m',
      languagesTitle: 'Linguagens mais utilizadas',
      languagesSubtitle: 'Distribuição real por volume de código nos repositórios',
      yearlyTitle: 'Evolução anual',
      calendarTitle: 'Calendário de contribuições (53 semanas)',
      calendarHint: 'Passe o cursor sobre qualquer dia para inspecionar o volume exato',
      contribSingular: 'contribuição',
      contribPlural: 'contribuições',
      less: 'Menos',
      more: 'Mais',
    },
    certificates: {
      heading: 'Certificados',
      subtitle: 'Clique em um certificado para ampliar ou validar a credencial.',
      showingPrefix: 'Exibindo',
      showingMiddle: 'de',
      viewLinkedin: 'Ver credenciais no LinkedIn',
      categories: {
        Todos: 'Todos',
        'Redes e Segurança': 'Redes e Segurança',
        'Dados, IA e Excel': 'Dados, IA e Excel',
        'Node.js e Mobile': 'Node.js e Mobile',
        'Python, Java e Fundamentos': 'Python, Java e Fundamentos',
      },
      verifiedCredential: 'Credencial Verificada',
      showLess: 'Mostrar menos',
      showAllPrefix: 'Ver todos',
      closeAria: 'Fechar certificado',
      issuedAt: 'Emitido em',
      validateCredential: 'Validar credencial',
    },
    skillsCerts: {
      eyebrow: '// HABILIDADES & CERTIFICAÇÕES (51+)',
      heading: 'Competências técnicas e formação verificada',
      subtitle:
        'Stack utilizada em sistemas reais de produção somada às 51 certificações técnicas concluídas entre Cisco Networking Academy e DIO.',
      certsTitle: 'Certificações Verificadas',
      highlightsTitle: 'Principais Certificações em Destaque',
      highlightsSubtitle: 'Cisco Networking Academy, IA aplicada, Engenharia de Dados, Python e Node.js — clique para ampliar.',
      searchPlaceholder: 'Buscar certificação por título ou tema...',
      searchAria: 'Buscar certificação por título ou tema',
      issuerFilterAria: 'Filtrar certificações por emissor',
      categoryFilterAria: 'Filtrar certificações por categoria',
      issuerAll: 'Todos os emissores',
      tableHeaders: {
        title: 'Certificação',
        issuer: 'Emissor',
        category: 'Categoria',
        date: 'Emissão',
      },
      emptyTitle: 'Nenhuma certificação encontrada',
      emptyDescription: 'Ajuste os filtros de categoria, emissor ou o termo de busca.',
      clearFilters: 'Limpar filtros',
    },
    beyondCode: {
      eyebrow: '// ALÉM DO CÓDIGO, AO VIVO & MARCOS',
      heading: 'Trajetória, operação ao vivo e quem sou fora do terminal',
      locationTag: 'BELÉM, PARÁ · AMAZÔNIA',
      personalBioLead:
        'Fora do editor, acredito que constância no código vem de constância na vida. Jogo futebol toda semana em Belém, mantenho minha rotina firme na academia e uso jogos competitivos para descomprimir.',
      personalBioBody:
        'Quando estou programando, quase sempre tem som rolando — ali ao lado está a minha playlist pessoal no YouTube Music, com as faixas que mais me acompanham.',
      personalPills: [
        '⚽ Futebol semanal',
        '🏋️ Academia & disciplina',
        '🎧 Minha playlist',
        '📍 Belém, Amazônia',
      ],
      spotify: {
        liveStatus: 'SPOTIFY · TOCANDO AGORA',
        recentlyPlayedStatus: 'SPOTIFY · ÚLTIMA OUVIDA',
        fallbackStatus: 'SPOTIFY · SESSÃO DE FOCO',
        fallbackTrack: 'Deep Focus & Coding Beats',
        fallbackArtist: 'Belém · Modo Produção',
        liveTag: '// AO VIVO',
        recentlyPlayedTag: '// HISTÓRICO',
        endpointTag: '// PLAYLIST STUDIO',
      },
      playlist: {
        personalTitle: 'MINHAS FAVORITAS · YOUTUBE MUSIC',
        personalSubtitle: 'As músicas que mais escuto enquanto programo.',
        playingStatus: 'YT MUSIC · TOCANDO',
        pausedStatus: 'YT MUSIC · PLAYLIST',
        playLabel: 'Tocar faixa',
        pauseLabel: 'Pausar faixa',
        prevLabel: 'Faixa anterior',
        nextLabel: 'Próxima faixa',
        queueToggleLabel: 'Abrir lista de músicas',
      },
      github: {
        heading: 'Atividade no GitHub',
        commitsUnit: 'commits',
        reposLabel: 'repositórios',
        streakLabel: 'maior sequência',
        daysUnit: 'dias',
        topLanguagesLabel: 'Top linguagens',
        viewProfile: 'Ver perfil',
      },
      belemLabel: 'BELÉM · PARÁ (BRASIL)',
      milestonesHeading: 'Marcos presenciais e entregas técnicas',
      milestoneBadges: {
        'hackathon-unama': 'Out/2026 · CAPITÃO',
        'apresentacao-sgep': 'Jun/2026 · GOVTECH',
        'cop30-belem': 'Nov/2025 · BELÉM · AMAZÔNIA',
      } as Record<string, string>,
    },
    contact: {
      eyebrow: '// CONTATO',
      heading: 'Vamos construir algo juntos?',
      description:
        'Aberto a posições Full-Stack, Back-End ou Engenharia de Dados, além de projetos em automação e IA. Respondo mais rápido por e-mail ou LinkedIn.',
      timezoneNote: 'Belém, Brasil · UTC-3 — alinhado com times do Brasil, EUA e Europa',
      copyEmailTitle: 'Copiar e-mail direto',
      copiedLabel: 'E-mail copiado!',
      emailButton: 'E-mail',
      resumeButton: 'Currículo PDF',
      formTitle: 'Enviar mensagem direta',
      formSubtitle: 'Preencha abaixo e respondo em até 24h úteis.',
      nameLabel: 'Nome',
      namePlaceholder: 'Como posso te chamar?',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@empresa.com',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Conte um pouco sobre o projeto, vaga ou desafio técnico...',
      submitIdle: 'Enviar mensagem',
      submitSending: 'Enviando...',
      submitSuccess: 'Mensagem enviada! Obrigado pelo contato.',
      submitMailtoFallback:
        'Cliente de e-mail aberto para envio direto para jppsc2005@gmail.com.',
      submitError: 'Não foi possível enviar pelo formulário. Abrindo e-mail direto.',
    },
    footer: {
      subtitle: 'Desenvolvedor Full-Stack & Dados · UTC-3',
      copyright: '© 2026 João Paulo Gomes · Belém, Pará, Brasil',
      backToTopAria: 'Voltar ao topo',
      topLabel: 'Topo',
    },
    aiAssistant: {
      eyebrow: '// PERGUNTE À MINHA IA',
      heading: 'Explore minha experiência em segundos',
      terminalHeader: '✦ ASSISTENTE DE CARREIRA · BASEADO NO MEU CURRÍCULO E PROJETOS',
      contextBadge: 'RAG · CONTEXTO 2024–2026',
      presets: [
        { id: 'seduc', label: 'Qual foi seu impacto nos sistemas da SEDUC-PA?' },
        { id: 'stacks', label: 'Quais stacks você usa hoje em produção?' },
        { id: 'dados', label: 'Como você trabalha com Dados, ETL e IA?' },
      ],
      initialQuestion: 'Qual foi seu impacto nos sistemas da SEDUC-PA?',
      initialAnswer:
        'Na SAGEP/SEDUC-PA (desde jul/2025), desenvolvi o SEDUC-PA · Resultados e Bonificação Escolar (pipeline ETL em Python/Pandas + PostgreSQL/PLpgSQL e portal Next.js para 972 escolas nas 12 Regiões de Integração do Pará) e o sistema Gestão de Designações (Next.js, TypeScript, Drizzle ORM e Neon PostgreSQL), além de atuar no estudo de complexidade escolar (2025–2026) e na auditoria do Precatório do FUNDEF.',
      inputAria: 'Pergunte sobre a carreira de João Paulo',
      inputPlaceholder:
        'Pergunte sobre experiência, arquitetura, disponibilidade ou projetos...',
      submitIdle: 'Perguntar',
      submitLoading: 'Consultando...',
      sourceLocal: 'BASE LOCAL VERIFICADA',
      sourceApi: 'GEMINI · ONLINE',
      onlineBadge: 'Gemini · Online',
      idlePrompt: 'Selecione uma sugestão acima ou digite sua pergunta abaixo para iniciar.',
      presetInstantBadge: 'RESPOSTA INSTANTÂNEA · PERFIL VERIFICADO',
      minCharsHint: 'mín. 3 caracteres',
      remainingSuffix: 'restantes/h',
      limitReached: 'Limite de 5 perguntas/hora atingido.',
      limitContactCta: 'Ir para contato →',
      localFallbackNotice: 'Modo local (API serverless não configurada neste host)',
    },
    commandPalette: {
      dialogLabel: 'Paleta de comandos',
      placeholder: 'Ir para seção, abrir projeto, alternar tema ou idioma...',
      escLabel: 'ESC',
      empty: 'Nenhum comando ou projeto correspondente.',
      groups: {
        navigation: 'NAVEGAÇÃO',
        actions: 'AÇÕES RÁPIDAS',
        projects: 'PROJETOS & ESTUDOS DE CASO',
      },
      items: {
        goHome: 'Ir para Início & Métricas',
        goJourney: 'Explorar Jornada de Desafios',
        goAi: 'Perguntar à IA de Carreira',
        goProjects: 'Ver Projetos em Destaque',
        goSkills: 'Ver Habilidades & Stack',
        goCerts: 'Ver Certificações Verificadas (51)',
        goBeyond: 'Além do Código, Telemetria & Marcos',
        goContact: 'Ir para Contato',
        toggleTheme: 'Alternar Tema Claro / Escuro',
        toggleLang: 'Alternar Idioma (PT / EN)',
        copyEmail: 'Copiar e-mail (jppsc2005@gmail.com)',
        openResume: 'Baixar Currículo PDF',
      },
      actionHints: {
        theme: 'Tema',
        lang: 'PT/EN',
        copy: 'Copiar',
        pdf: 'PDF ↗',
        live: 'Preview ↗',
        caseStudy: 'Arquitetura ↗',
      },
    },
  },
  en: {
    navbar: {
      brandAlt: 'João Paulo Gomes Logo',
      about: 'About',
      journey: 'Journey',
      projects: 'Projects',
      skills: 'Skills',
      metrics: 'Metrics',
      certificates: 'Certificates',
      contact: 'Contact',
      copyEmailTitle: 'Copy',
      copied: 'Copied!',
      email: 'Email',
      langToggleLabel: 'Switch language to Portuguese',
      themeToggleToDark: 'Enable dark mode',
      themeToggleToLight: 'Enable light mode',
      aiTrigger: '✦ AI',
      cmdPaletteAria: 'Open command palette (Ctrl+K)',
    },
    hero: {
      badge: 'Open to opportunities · Belém, PA (UTC-3)',
      headline: 'I build data systems and web products that run in production.',
      subtitleLead: "I'm",
      subtitleMid: ', a Full-Stack, Back-End, and Data Engineer with 1.5+ years of hands-on experience at',
      subtitleEnd:
        'building ETL pipelines for 972 state schools and GovTech systems, alongside full web products, AI workflows, and a Systems Analysis degree at UNAMA.',
      primaryCta: 'Explore projects',
      secondaryCta: 'Download Resume PDF',
      portraitAlt: 'Portrait of João Paulo Gomes',
      metrics: {
        schools: 'SCHOOLS IMPACTED (SEDUC-PA)',
        commits: 'PRODUCTION COMMITS ON GITHUB',
        certificates: 'TECHNICAL CERTIFICATIONS',
        years: 'YEARS IN PRODUCTION SYSTEMS',
      },
      terminalPrefix: '> Hi, welcome · Active session',
      greetingPrefix: "I'm",
      subtitle:
        'Full-Stack & Data Developer — building production web systems, APIs, and ETL pipelines.',
      description:
        'Systems Analysis & Development student at UNAMA and IT Intern at SEDUC-PA. Explore my engineering track as a sequence of real technical missions and test live deployments.',
      secondaryShowcaseCta: 'Explore live showcase',
    },
    heroCoreSequence: {
      eyebrow: '// ENGINEERING CORE',
      heading: 'Modular architecture engineered layer by layer.',
      subtitle:
        'From Python & SQL data pipelines to production web interfaces — every layer locks into place deterministically.',
      scrollHint: 'Scroll to assemble the core',
      frameLabel: 'FRAME',
    },
    devCard: {
      headerTag: 'PROFILE // OPERATOR',
      ageUnit: 'LVL',
      roleTag: 'FULL-STACK',
      locationTag: 'BELÉM · BR',
      orgTag: 'SEDUC-PA',
      classLine: 'Class: Full-Stack & Data · ADS UNAMA',
      statTitles: {
        PRJ: 'Production projects',
        CRT: 'Verified certificates',
        EXP: 'Experience at SEDUC-PA',
        CMT: 'All-time commits',
        REP: 'GitHub repositories',
        ADS: 'UNAMA degree',
      },
      yearsSuffix: 'Y',
      githubMetricsLink: 'View GitHub metrics',
      resumeLink: 'Resume PDF',
    },
    about: {
      heading: 'About',
      bioParagraph1Prefix: "I'm",
      bioParagraph1Suffix:
        'years old, based in Belém (PA, Brazil), and studying Systems Analysis & Development at UNAMA. At SAGEP/SEDUC-PA I build Python pipelines, data audits, and internal systems for the state school network — turning complex spreadsheets into reliable software.',
      bioParagraph2:
        'Outside my internship, I build full end-to-end applications from database modeling to the user interface — from delivery platforms with automated thermal printing to public dashboards tracking nearly a thousand schools. My core focus is back-end engineering with Node.js, Python, and PostgreSQL while advancing across Full-Stack architecture.',
      experience: {
        role: 'IT Intern',
        label: 'Experience',
        activeBadge: 'Active',
        organization: 'Pará State Department of Education (SEDUC-PA)',
        periodLabel: 'Jul 2025 – Present',
        location: 'Belém, Pará, Brazil',
        highlights: [
          'Built SEDUC-PA · School Results & Bonus (ETL pipeline and portal for 972 schools across all 12 Integration Regions of Pará) and Staff Assignment Management (allocations, deviations, and school leadership across School, DRE, and HQ modules).',
          'Conducted technical studies and strategic database audits for the state network, including the school management complexity study (2025–2026) and FUNDEF court-ordered settlement (Precatório) data auditing.',
          'Automated administrative workflows and data sync between corporate spreadsheets and relational PostgreSQL databases at SAGEP.',
        ],
        viewProjectsCta: 'View SEDUC projects →',
      },
      education: {
        institution: 'UNAMA — University of Amazonia',
        label: 'Education',
        period: '2024 – 2027',
        courseLine: 'Systems Analysis & Development · Information Technology',
        degreeType: 'Associate / Technologist Degree',
        focus: [
          'Back-End Engineering & Web Architecture',
          'Data Modeling & SQL',
          'Computer Networks & Security',
        ],
      },
      availability: {
        eyebrow: '// AVAILABILITY',
        statusMain: 'Available · Jr Roles',
        statusSub: 'Remote or Belém, PA',
        focusLabel: 'Current focus',
        focusValue: 'Back-End · Full-Stack · Data',
        stackLabel: 'Core stack',
        stackValue: 'Python · TypeScript · Rust · PostgreSQL',
      },
    },
    milestones: {
      eyebrow: 'Milestones & Events',
      items: [
        {
          id: 'hackathon-unama',
          date: 'Oct/2026',
          title: 'Hackathon UNAMA 2026',
          summary: 'Team captain & delivery of the SYNAPSE AI MVP (FastAPI, n8n, PostgreSQL).',
          image: '/events/hackathon-unama.webp',
          imageAlt: 'Team photo in the auditorium during Hackathon UNAMA 2026',
        },
        {
          id: 'apresentacao-sgep',
          date: 'Jun/2026',
          title: 'SGEP Presentation (SEDUC-PA)',
          summary: 'Educational Intelligence Dashboard built on 2023–2025 INEP data and Leaflet map.',
          image: '/events/apresentacao-sgep.png',
          imageAlt: 'Editorial choropleth map of Pará representing the SGEP dashboard at SEDUC-PA',
        },
        {
          id: 'cop30-belem',
          date: 'Nov/2025',
          title: 'COP30 Brazil Amazon (Belém, PA)',
          summary: 'Attended technology, sustainability panels, and academic project showcases.',
          image: '/events/cop30-belem.webp',
          imageAlt: 'Project presentation at UNAMA during the COP30 agenda in Belém',
        },
      ] as MilestoneCopy[],
    },
    journey: {
      heading: 'Challenge Journey',
      subtitle:
        'Every production system started with a real operational problem. Select a mission to inspect the objective, architecture, and outcome.',
      objectiveTitle: 'Objective / Real Problem',
      architectureTitle: 'Architecture & Technical Decisions',
      stackTitle: 'Equipped Stack',
      deliveryTitle: 'Production Delivery',
      repoButton: 'View repository',
      statusLabels: {
        CONCLUÍDA: 'COMPLETED',
        'EM OPERAÇÃO': 'OPERATIONAL',
        'DESAFIO ATUAL': 'ACTIVE MISSION',
      } as Record<MissionStatus, string>,
    },
    projects: {
      heading: 'Projects',
      subtitle: 'Click any cover to inspect the interface across Desktop, Tablet, or Mobile.',
      showingPrefix: 'Showing',
      showingMiddle: 'of',
      searchPlaceholder: 'Filter by name or tech...',
      searchAriaLabel: 'Filter projects by name or technology',
      clearSearchAria: 'Clear search',
      showLess: 'Show less',
      showAllPrefix: 'View all projects',
      emptyTitle: 'No projects found',
      emptyDescription:
        'No projects match the current filters. Try another keyword or reset the filters.',
      clearFilters: 'Clear filters',
      categories: {
        Todos: 'All',
        'Full-Stack': 'Full-Stack',
        'Front-end': 'Front-end',
        'Dados & BI': 'Data & BI',
      } as Record<'Todos' | ProjectCategory, string>,
      card: {
        liveBadge: 'Live',
        enterpriseBadge: 'Enterprise',
        livePreviewButton: 'Live preview',
        architectureButton: 'View architecture',
        codeButton: 'Code',
        privateRepoBadge: 'Private repo',
        privateRepoTitle: 'Private repository',
        coverAriaPrefix: 'Open live preview of',
        coverCaseAriaPrefix: 'Open case study of',
      },
      caseStudy: {
        eyebrow: 'ENTERPRISE · CASE STUDY',
        problemTitle: 'Real Problem & Context',
        architectureTitle: 'Architecture & Data Flow',
        highlightsTitle: 'Engineering Decisions',
        stackTitle: 'Tech Stack',
        deliveryTitle: 'Production Impact',
        closeAria: 'Close case study',
        closeButton: 'Close',
        privacyNote: 'Due to institutional security and privacy compliance (LGPD), source code and internal environments remain private.',
      },
      modal: {
        closeAria: 'Close preview',
        reloadAria: 'Reload iframe',
        openNewTab: 'Open in new tab',
        loadingText: 'Loading live application...',
        slowLoadText: 'If loading is slow or blocked, open directly in a new tab.',
        blockedTitle: 'Preview blocked by security policy',
        blockedFallback:
          'This application blocks embedded iframe rendering via security headers (X-Frame-Options).',
        privateRepo: 'Private repo',
        repository: 'Repository',
      },
    },
    metrics: {
      skillsHeading: 'Skills',
      skillAreas: [
        {
          title: 'Back-End & APIs',
          description: 'REST API design, business rules, authentication, and data persistence.',
        },
        {
          title: 'Data, SQL & Automation',
          description: 'ETL extraction, auditing, relational modeling, and BI dashboards.',
        },
        {
          title: 'Front-End & UI',
          description: 'Responsive, accessible, and component-driven web interfaces.',
        },
        {
          title: 'Networks, Infra & Delivery',
          description: 'Networking fundamentals, operational security, and cloud deployment.',
        },
      ],
      githubHeading: 'GitHub',
      consolidatedPrefix: 'Consolidated metrics for',
      updatedAt: 'Updated on',
      syncedLive: 'Synced live',
      viewProfile: 'View profile',
      kpis: {
        commitsLabel: 'All-time commits',
        commitsDetailSuffix: 'commits in',
        reposLabel: 'Repositories',
        reposPublic: 'public',
        reposPrivate: 'private',
        contribsLabel: 'Total contributions',
        contribsDetail: 'in the last 12 months',
        streakLabel: 'Best streak',
        streakUnit: 'days',
        streakPeakPrefix: 'Peak of',
        streakPeakIn: 'on',
      },
      monthlyTitle: 'Monthly contributions (last 12 months)',
      activeDaysSuffix: 'active days in period',
      total12m: '12m Total',
      languagesTitle: 'Most used languages',
      languagesSubtitle: 'Real distribution by code volume across repositories',
      yearlyTitle: 'Yearly progression',
      calendarTitle: 'Contribution calendar (53 weeks)',
      calendarHint: 'Hover over any day to inspect exact activity',
      contribSingular: 'contribution',
      contribPlural: 'contributions',
      less: 'Less',
      more: 'More',
    },
    certificates: {
      heading: 'Certificates',
      subtitle: 'Click any certificate card to zoom in or verify the credential.',
      showingPrefix: 'Showing',
      showingMiddle: 'of',
      viewLinkedin: 'View credentials on LinkedIn',
      categories: {
        Todos: 'All',
        'Redes e Segurança': 'Networking & Security',
        'Dados, IA e Excel': 'Data, AI & Excel',
        'Node.js e Mobile': 'Node.js & Mobile',
        'Python, Java e Fundamentos': 'Python, Java & Core',
      },
      verifiedCredential: 'Verified Credential',
      showLess: 'Show less',
      showAllPrefix: 'View all',
      closeAria: 'Close certificate',
      issuedAt: 'Issued on',
      validateCredential: 'Verify credential',
    },
    skillsCerts: {
      eyebrow: '// SKILLS & CERTIFICATIONS (51+)',
      heading: 'Technical stack and verified credentials',
      subtitle:
        'Production tools paired with 51 technical certifications earned across Cisco Networking Academy and DIO.',
      certsTitle: 'Verified Certifications',
      highlightsTitle: 'Featured Certifications',
      highlightsSubtitle: 'Cisco Networking Academy, Applied AI, Data Engineering, Python, and Node.js — click to enlarge.',
      searchPlaceholder: 'Search certification by title or topic...',
      searchAria: 'Search certification by title or topic',
      issuerFilterAria: 'Filter certifications by issuer',
      categoryFilterAria: 'Filter certifications by category',
      issuerAll: 'All issuers',
      tableHeaders: {
        title: 'Certification',
        issuer: 'Issuer',
        category: 'Category',
        date: 'Issued',
      },
      emptyTitle: 'No certification found',
      emptyDescription: 'Try adjusting the category, issuer filter, or search query.',
      clearFilters: 'Clear filters',
    },
    beyondCode: {
      eyebrow: '// BEYOND CODE, LIVE & MILESTONES',
      heading: 'Background, live telemetry, and life outside the terminal',
      locationTag: 'BELÉM, PARÁ · AMAZON',
      personalBioLead:
        'Outside the editor, I believe consistency in code comes from consistency in life. I play weekly soccer in Belém, keep a disciplined gym routine, and unwind with competitive games.',
      personalBioBody:
        "Whenever I'm coding, music is almost always playing — right next to this is my personal YouTube Music playlist with the tracks that keep me in flow.",
      personalPills: [
        '⚽ Weekly soccer',
        '🏋️ Gym & discipline',
        '🎧 My playlist',
        '📍 Belém, Amazonia',
      ],
      spotify: {
        liveStatus: 'SPOTIFY · NOW PLAYING',
        recentlyPlayedStatus: 'SPOTIFY · RECENTLY PLAYED',
        fallbackStatus: 'SPOTIFY · FOCUS SESSION',
        fallbackTrack: 'Deep Focus & Coding Beats',
        fallbackArtist: 'Belém · Production Mode',
        liveTag: '// LIVE',
        recentlyPlayedTag: '// RECENT',
        endpointTag: '// STUDIO PLAYLIST',
      },
      playlist: {
        personalTitle: 'MY FAVORITES · YOUTUBE MUSIC',
        personalSubtitle: 'The tracks I listen to most while coding.',
        playingStatus: 'YT MUSIC · PLAYING',
        pausedStatus: 'YT MUSIC · PLAYLIST',
        playLabel: 'Play track',
        pauseLabel: 'Pause track',
        prevLabel: 'Previous track',
        nextLabel: 'Next track',
        queueToggleLabel: 'Toggle playlist queue',
      },
      github: {
        heading: 'GitHub Activity',
        commitsUnit: 'commits',
        reposLabel: 'repositories',
        streakLabel: 'best streak',
        daysUnit: 'days',
        topLanguagesLabel: 'Top languages',
        viewProfile: 'View profile',
      },
      belemLabel: 'BELÉM · PARÁ (BRAZIL)',
      milestonesHeading: 'In-person milestones & technical showcases',
      milestoneBadges: {
        'hackathon-unama': 'Oct/2026 · CAPTAIN',
        'apresentacao-sgep': 'Jun/2026 · GOVTECH',
        'cop30-belem': 'Nov/2025 · BELÉM · AMAZON',
      } as Record<string, string>,
    },
    contact: {
      eyebrow: '// CONTACT',
      heading: "Let's build something together?",
      description:
        'Open to Full-Stack, Back-End, and Data Engineering roles, as well as automation and AI consulting. Fastest response via email or LinkedIn.',
      timezoneNote: 'Belém, Brazil · UTC-3 — aligned with teams across Brazil, US & Europe',
      copyEmailTitle: 'Copy direct email',
      copiedLabel: 'Email copied!',
      emailButton: 'Email',
      resumeButton: 'Resume PDF',
      formTitle: 'Send a direct message',
      formSubtitle: 'Fill out the form below and I will reply within 1 business day.',
      nameLabel: 'Name',
      namePlaceholder: 'How should I call you?',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Briefly share the role, project, or technical challenge...',
      submitIdle: 'Send message',
      submitSending: 'Sending...',
      submitSuccess: 'Message sent! Thank you for reaching out.',
      submitMailtoFallback:
        'Your email client opened to send directly to jppsc2005@gmail.com.',
      submitError: 'Form submission failed. Opening direct email instead.',
    },
    footer: {
      subtitle: 'Full-Stack & Data Developer · UTC-3',
      copyright: '© 2026 João Paulo Gomes · Belém, Pará, Brazil',
      backToTopAria: 'Back to top',
      topLabel: 'Top',
    },
    aiAssistant: {
      eyebrow: '// ASK MY AI',
      heading: 'Explore my engineering track in seconds',
      terminalHeader: '✦ CAREER ASSISTANT · GROUNDED IN RESUME & SHIPPED SYSTEMS',
      contextBadge: 'RAG · CONTEXT 2024–2026',
      presets: [
        { id: 'seduc', label: 'What was your impact on SEDUC-PA systems?' },
        { id: 'stacks', label: 'What tech stacks do you use in production today?' },
        { id: 'dados', label: 'How do you work with Data, ETL, and AI?' },
      ],
      initialQuestion: 'What was your impact on SEDUC-PA systems?',
      initialAnswer:
        'At SAGEP/SEDUC-PA (since Jul 2025), I built SEDUC-PA · School Results & Bonus (Python/Pandas + PostgreSQL/PLpgSQL ETL pipeline and Next.js portal covering 972 schools across 12 Integration Regions of Pará) and Staff Assignment Management (Next.js, TypeScript, Drizzle ORM on Neon PostgreSQL), alongside the 2025–2026 school complexity study and FUNDEF audit.',
      inputAria: "Ask about João Paulo's engineering experience",
      inputPlaceholder: 'Ask about experience, architecture, availability, or projects...',
      submitIdle: 'Ask',
      submitLoading: 'Querying...',
      sourceLocal: 'VERIFIED LOCAL CONTEXT',
      sourceApi: 'GEMINI · ONLINE',
      onlineBadge: 'Gemini · Online',
      idlePrompt: 'Pick a quick suggestion above or type your question below to begin.',
      presetInstantBadge: 'INSTANT ANSWER · VERIFIED PROFILE',
      minCharsHint: 'min. 3 chars',
      remainingSuffix: 'left/hr',
      limitReached: 'Hourly limit of 5 custom questions reached.',
      limitContactCta: 'Go to contact →',
      localFallbackNotice: 'Local mode (serverless API not configured on this host)',
    },
    commandPalette: {
      dialogLabel: 'Command palette',
      placeholder: 'Jump to section, open project, switch theme or language...',
      escLabel: 'ESC',
      empty: 'No matching command or project found.',
      groups: {
        navigation: 'NAVIGATION',
        actions: 'QUICK ACTIONS',
        projects: 'PROJECTS & CASE STUDIES',
      },
      items: {
        goHome: 'Go to Home & Metrics',
        goJourney: 'Explore Challenge Journey',
        goAi: 'Ask Career AI Assistant',
        goProjects: 'View Featured Projects',
        goSkills: 'View Skills & Stack',
        goCerts: 'View Verified Certifications (51)',
        goBeyond: 'Beyond Code, Live Telemetry & Milestones',
        goContact: 'Go to Contact',
        toggleTheme: 'Toggle Light / Dark Theme',
        toggleLang: 'Switch Language (PT / EN)',
        copyEmail: 'Copy email (jppsc2005@gmail.com)',
        openResume: 'Download Resume PDF',
      },
      actionHints: {
        theme: 'Theme',
        lang: 'PT/EN',
        copy: 'Copy',
        pdf: 'PDF ↗',
        live: 'Preview ↗',
        caseStudy: 'Case study ↗',
      },
    },
  },
} as const;

export const MISSIONS_EN: Record<string, MissionTranslation> = {
  'missao-01': {
    code: 'MISSION 01',
    title: 'Core Foundations & Networking',
    shortTitle: 'CS Fundamentals, Networking & Certifications',
    statusLabel: 'COMPLETED',
    period: '2024 – 2025',
    objective:
      'Build a solid foundation in Systems Analysis & Development (UNAMA), back-end engineering, SQL, and computer networking before shipping real public-sector systems.',
    architecture: [
      'Hands-on training in Node.js (CommonJS/ESModules), REST APIs, relational data modeling, and data automation.',
      'Cisco certifications in IP addressing, network troubleshooting, and security applied to application integrity.',
      'Joined SEDUC-PA as an IT Intern (Jul 2025), bridging educational database auditing with full-stack web delivery.',
    ],
    delivery:
      '51 verified technical certifications (Cisco + DIO) and immediate transition into production state-network systems.',
    actionLabel: 'View 51 certificates',
  },
  'missao-02': {
    code: 'MISSION 02',
    title: 'Commercial Ops · Raízes Delivery',
    shortTitle: 'Real-Time Ordering & Store Management',
    statusLabel: 'COMPLETED',
    period: '2025',
    objective:
      'Replace manual chat ordering and third-party marketplace fees with a dedicated full-stack platform connecting storefront customers, kitchen dispatch, and revenue tracking.',
    architecture: [
      'Decoupled React SPA (Vite on Vercel) paired with a Flask REST API (Railway) using SQLAlchemy ORM on SQLite/PostgreSQL.',
      'JWT authentication via Flask-JWT-Extended + Werkzeug security, region-based delivery fees, and multi-method checkout.',
      'Live Kitchen Order Radar with audio/visual alerts, 4-stage order tracking, and financial analytics dashboard.',
    ],
    delivery:
      'Complete production commercial platform featuring isolated roles for customer ordering, kitchen queue, and management.',
    actionLabel: 'View project in showcase',
  },
  'missao-03': {
    code: 'MISSION 03',
    title: 'State Scale · SEDUC-PA Results & Bonus',
    shortTitle: 'ETL Pipelines & Educational Indicators',
    statusLabel: 'COMPLETED',
    period: '2025 – 2026',
    objective:
      'Automate extraction, auditing, and consolidation of assessment scores and tie-breaker criteria across state schools in all 12 Integration Regions of Pará.',
    architecture: [
      'Python ETL pipeline using Pandas, OpenPyXL, and Psycopg2 to sanitize .xlsx/.pdf spreadsheets and validate school records.',
      'Automated loading into PostgreSQL with materialized views and statistical tie-breaking rules implemented in PLpgSQL.',
      'Analytical Next.js (App Router), TypeScript, and Tailwind CSS portal for querying 972 schools, rankings, and awards.',
    ],
    delivery:
      'Analytical portal shipped with a reproducible Python and PostgreSQL/PLpgSQL auditing pipeline covering 972 schools.',
    actionLabel: 'View project in showcase',
  },
  'missao-04': {
    code: 'MISSION 04',
    title: 'Critical GovTech Systems · SAGEP',
    shortTitle: 'Rust Time-Tracking & Staff Assignments',
    statusLabel: 'OPERATIONAL',
    period: '2026 · Current',
    objective:
      'Power mission-critical operations at SAGEP/SEDUC-PA: official employee attendance (Ponto SAGEP) and network-wide school leadership assignment auditing (Gestão de Designações).',
    architecture: [
      'Ponto SAGEP: Rust API (Axum 0.8 + SQLx 0.8 + Tokio) with 13 PostgreSQL migrations, UTC audit clock, Argon2 + HttpOnly + CSRF, on-demand GPS geofencing, and SHA-256 tamper seals.',
      'Gestão de Designações: Next.js 16 + Drizzle ORM on Neon PostgreSQL with School, DRE, and HQ modules, hashed Python importer, and global Ctrl+K search.',
      'Strict focus on immutable audit trails via PostgreSQL triggers and LGPD data-isolation boundaries.',
    ],
    delivery:
      'Two enterprise GovTech platforms engineered for security, auditability, and state-wide workforce oversight.',
    actionLabel: 'Explore GovTech projects',
  },
  'missao-05': {
    code: 'MISSION 05',
    title: 'Digital Presence & AI · Pró-Solar & Resmart',
    shortTitle: 'Websites, Marketing & Design via Skill + MCP',
    statusLabel: 'OPERATIONAL',
    period: '2026 · Current',
    objective:
      'Structure the digital presence, lead generation, and continuous marketing workflow for Pró-Solar Engenharia and Resmart Construtora, eliminating manual bottlenecks in visual asset creation.',
    architecture: [
      'Production web portals in TanStack Start, React, TypeScript, and Tailwind CSS: real-time solar ROI simulator (kWp, panels, payback, 25-year savings) for Pró-Solar and institutional COP-30 portfolio for Resmart.',
      'Custom brand-and-content Skill connected via MCP servers to Canva (master template & Brand Kit), Google Sheets (editorial queue, identity & audit log), and Google Drive (real field photo repository).',
      'Standardized 18-step pipeline enforcing a two-tier Visual Validation gate (13-point binary brand checklist + weighted aesthetic score ≥ 85/100 on rendered image) before human approval.',
    ],
    delivery:
      'Two commercial portals live in production paired with an automated Skill + MCP creative production pipeline.',
    actionLabel: 'Open Pró-Solar preview',
  },
  'missao-06': {
    code: 'MISSION 06',
    title: 'Governance & AI · SYNAPSE AI',
    shortTitle: 'Explainable Discovery & Data Bridge',
    statusLabel: 'ACTIVE MISSION',
    period: '2026 · Hackathon UNAMA',
    objective:
      'Turn isolated, undocumented spreadsheets (CSV/TSV/XLS/XLSX) into verifiable relational links while blocking unreviewed automated changes.',
    architecture: [
      'React 19 + TypeScript front-end integrated with FastAPI + SQLAlchemy 2 + PostgreSQL and authenticated n8n webhooks.',
      'Deterministic heuristic engine scoring candidate keys by normalization, set intersection, cardinality, and null ratio without opaque LLMs.',
      'Mandatory human-in-the-loop governance: Data Bridge execution stays locked until reviewer sign-off, guarded by Argon2id and SHA-256 tokens.',
    ],
    delivery:
      'Shipped MVP platform with auditable data reconciliation, execution logs, and CSV/JSON export.',
    actionLabel: 'Open live preview',
  },
};

export const PROJECTS_EN: Record<string, ProjectTranslation> = {
  'synapse-ai': {
    tagline: 'Explainable discovery, human governance, and auditable data integration',
    description:
      'UNAMA 2026 Hackathon MVP: deterministic heuristic engine triggered via authenticated n8n webhooks to score candidate join keys across CSV/XLSX files, requiring human sign-off before the Data Bridge reconciles records in FastAPI and PostgreSQL.',
    iframeBlockedReason:
      'This application sets X-Frame-Options: DENY for security and must be opened directly in a new tab.',
  },
  'raizes-delivery': {
    tagline: 'Complete restaurant delivery platform, real-time kitchen radar, and finances',
    description:
      'Decoupled full-stack platform (React SPA + Flask REST API with JWT and SQLAlchemy) eliminating aggregator fees, calculating region-based shipping, updating kitchen status live, and offering a financial control panel.',
  },
  'gestao-designacoes-seduc': {
    tagline: 'GovTech platform for network oversight, staff placements, and school leadership',
    description:
      'Institutional platform built for SAGEP/SEDUC-PA with Next.js 16 and Drizzle ORM on Neon PostgreSQL, featuring School, DRE, and HQ modules, Ctrl+K search, tracked Python imports, and placement audit logs.',
  },
  'sistema-seduc': {
    tagline: 'State-wide indicator consolidation, tie-breaking rules, and school bonus portal',
    description:
      'Python ETL pipeline (Pandas, OpenPyXL, Psycopg2) extracting and auditing scores across all 12 Integration Regions of Pará, refreshing PostgreSQL/PLpgSQL materialized views and serving rankings in Next.js.',
  },
  'ponto-sagep-seduc': {
    tagline: 'Electronic attendance PWA with geofencing perimeter and Rust back-end',
    description:
      'Official SAGEP/SEDUC-PA attendance PWA powered by Rust (Axum 0.8 + SQLx 0.8) and 13 PostgreSQL migrations: auditable UTC clock, on-demand LGPD geofence, Argon2/CSRF auth, and SHA-256 monthly seals.',
  },
  'auditoria-fundef-seduc': {
    tagline: 'GovTech · Data Auditing · Institutional Dashboard',
    description:
      'Official audit and reconciliation dashboard covering 49 Banpará reports (2024–2026), consolidating R$ 1.347B across 77,910 records for 26,360 CPFs (staff and legal heirs), with 99.90% confirmed payments (R$ 1.346B) and an auditable trail of 84 records (R$ 1.39M) pending review.',
  },
  'prosolar-landing': {
    tagline: 'High-conversion landing page with real-time solar PV sizing simulator',
    description:
      'SSR application built with TanStack Start, React 19, and Tailwind CSS v4 featuring an interactive financial solar calculator (kWp capacity, panel count, payback, 25-year savings), Recharts charts, and WhatsApp lead routing.',
  },
  'resmart-construtora': {
    tagline: 'Institutional engineering and high-standard construction portal',
    description:
      'Responsive web showcase highlighting residential developments, COP-30 infrastructure initiatives, and financed housing programs, engineered with React and TanStack.',
  },
  'porsche-sales-dashboard': {
    tagline: 'Interactive executive sales intelligence dashboard with cascading filters',
    description:
      'End-to-end transformation of raw sales spreadsheets via an audited Python pipeline into an interactive Chart.js executive dashboard with dynamic KPIs and cross-filtering.',
  },
  'sgep-sistema-educacional': {
    tagline: 'High-performance management dashboard for state school network analytics (SEDUC/PA)',
    description:
      'Interactive analytics dashboard built for spatial and statistical evaluation of Pará educational indicators, combining Chart.js charts, thematic maps, and Python data tooling.',
  },
  'cart-page': {
    tagline: 'Responsive digital business card with Dark/Light mode and QR Code',
    description:
      'Minimalist digital profile and link hub with instant theme switching, lightweight CSS micro-interactions, and scannable QR Code sharing.',
  },
};

export function formatExperienceDuration(
  startYear: number,
  startMonth: number,
  lang: Language,
  referenceDate: Date = new Date(),
): string {
  const currentYear = referenceDate.getFullYear();
  const currentMonth = referenceDate.getMonth() + 1;
  const totalMonths = Math.max(
    1,
    (currentYear - startYear) * 12 + (currentMonth - startMonth) + 1,
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (lang === 'en') {
    if (years === 0) return `${months} ${months === 1 ? 'mo' : 'mos'}`;
    if (months === 0) return `${years} ${years === 1 ? 'yr' : 'yrs'}`;
    return `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`;
  }

  if (years === 0) return `${months} ${months === 1 ? 'mês' : 'meses'}`;
  if (months === 0) return `${years} ${years === 1 ? 'ano' : 'anos'}`;
  return `${years} ${years === 1 ? 'ano' : 'anos'} e ${months} ${months === 1 ? 'mês' : 'meses'}`;
}
