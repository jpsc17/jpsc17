export type MissionStatus = 'CONCLUÍDA' | 'EM OPERAÇÃO' | 'DESAFIO ATUAL';

export interface MissionItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  status: MissionStatus;
  period: string;
  objective: string;
  architecture: string[];
  stack: string[];
  delivery: string;
  actionLabel: string;
  projectId?: string;
  href?: string;
  repoUrl?: string;
}

export const MISSIONS: MissionItem[] = [
  {
    id: 'missao-01',
    code: 'MISSÃO 01',
    title: 'Base Técnica & Redes',
    shortTitle: 'Fundamentos, Redes e Certificações',
    status: 'CONCLUÍDA',
    period: '2024 – 2025',
    objective:
      'Consolidar a base em Análise e Desenvolvimento de Sistemas (UNAMA), arquitetura back-end, SQL e redes de computadores antes de assumir sistemas reais na administração pública.',
    architecture: [
      'Formação prática em back-end com Node.js (CommonJS/ESModules), APIs REST, modelagem relacional e automação de dados.',
      'Certificações Cisco em endereçamento IP, troubleshooting e segurança de redes aplicadas à infraestrutura e integridade de aplicações.',
      'Entrada como estagiário de TI na SEDUC-PA (jul. de 2025), conectando análise de bases educacionais ao desenvolvimento web.',
    ],
    stack: ['Node.js', 'Python', 'SQLite', 'PostgreSQL', 'Cisco', 'Git & GitHub'],
    delivery:
      '51 certificações técnicas verificadas (Cisco + DIO) e transição direta para sistemas em produção na rede estadual.',
    actionLabel: 'Ver 51 certificados',
    href: '#certificados',
  },
  {
    id: 'missao-02',
    code: 'MISSÃO 02',
    title: 'Operação Comercial · Raízes Delivery',
    shortTitle: 'Pedidos em Tempo Real & Gestão',
    status: 'CONCLUÍDA',
    period: '2025',
    objective:
      'Substituir pedidos manuais por mensagens e taxas de aplicativos agregadores por uma plataforma própria completa conectando cliente, cozinha e controle financeiro.',
    architecture: [
      'Arquitetura desacoplada entre SPA React (Vite) na Vercel e API REST Flask no Railway com SQLAlchemy ORM (SQLite local e PostgreSQL em produção).',
      'Autenticação JWT via Flask-JWT-Extended + Werkzeug Security, cálculo automático de taxa por região e checkout com PIX, cartão e dinheiro.',
      'Radar de Pedidos para a cozinha com alertas visuais e sonoros, acompanhamento em 4 estados e dashboard financeiro de faturamento e ticket médio.',
    ],
    stack: ['React', 'TypeScript', 'Python', 'Flask', 'SQLAlchemy', 'PostgreSQL'],
    delivery:
      'Aplicação comercial completa em produção com fluxos separados para cliente final, cozinha e gerência.',
    actionLabel: 'Ver projeto na vitrine',
    href: '#projetos',
  },
  {
    id: 'missao-03',
    code: 'MISSÃO 03',
    title: 'Escala Estadual · SEDUC-PA Bonificação',
    shortTitle: 'ETL & Indicadores Educacionais',
    status: 'CONCLUÍDA',
    period: '2025 – 2026',
    objective:
      'Automatizar a extração, auditoria e consolidação de resultados avaliativos e critérios de desempate das escolas estaduais pelas 12 Regiões de Integração (RI) do Pará.',
    architecture: [
      'Pipeline Python com extract_seduc.py, Pandas, OpenPyXL e apply_full_fix.py para higienização de planilhas .xlsx/.pdf e validação de vínculos.',
      'Carga automatizada no PostgreSQL (Railway) com views materializadas e regras estatísticas de desempate em PLpgSQL.',
      'Interface analítica em Next.js (App Router), TypeScript e Tailwind CSS para consulta de unidades escolares, ranking e status de premiação.',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'Pandas', 'PostgreSQL', 'PLpgSQL'],
    delivery:
      'Painel analítico publicado na Vercel com pipeline reproduzível em Python e PostgreSQL/PLpgSQL.',
    actionLabel: 'Ver projeto na vitrine',
    href: '#projetos',
  },
  {
    id: 'missao-04',
    code: 'MISSÃO 04',
    title: 'Sistemas Críticos GovTech · SAGEP',
    shortTitle: 'Ponto Eletrônico Rust & Designações',
    status: 'EM OPERAÇÃO',
    period: '2026 · Atual',
    objective:
      'Sustentar operações críticas da SAGEP/SEDUC-PA: controle de frequência oficial (Ponto SAGEP) e planejamento/auditoria de equipes gestoras da rede (Gestão de Designações).',
    architecture: [
      'Ponto SAGEP: API em Rust (Axum 0.8 + SQLx 0.8 + Tokio) e 13 migrations PostgreSQL com relógio UTC (America/Belem), chaves de idempotência, Argon2 + cookies HttpOnly + CSRF, cerca eletrônica LGPD sob demanda e chancela SHA-256.',
      'Gestão de Designações: Next.js 16 + Drizzle ORM sobre Neon PostgreSQL com módulos Escolar, DRE e Sede, importador Python com hash e busca global (Ctrl+K).',
      'Foco rígido em imutabilidade documental (triggers PostgreSQL), trilha de auditoria e conformidade LGPD na separação entre base demonstrativa e institucional.',
    ],
    stack: ['Rust', 'Axum', 'Next.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL'],
    delivery:
      'Dois sistemas GovTech estruturados para auditoria, segurança operacional e acompanhamento da rede.',
    actionLabel: 'Explorar projetos GovTech',
    href: '#projetos',
  },
  {
    id: 'missao-05',
    code: 'MISSÃO 05',
    title: 'Presença Digital & IA · Pró-Solar & Resmart',
    shortTitle: 'Sites, Marketing & Design via Skill + MCP',
    status: 'EM OPERAÇÃO',
    period: '2026 · Atual',
    objective:
      'Estruturar a presença digital, a captação comercial e a operação contínua de marketing da Pró-Solar Engenharia e da Resmart Construtora, eliminando gargalos manuais na produção de peças visuais e páginas de conversão.',
    architecture: [
      'Portais em produção com TanStack Start, React, TypeScript e Tailwind CSS: simulador solar fotovoltaico em tempo real (kWp, painéis, payback e economia em 25 anos) na Pró-Solar e vitrine institucional de engenharia/COP-30 na Resmart Construtora.',
      'Skill customizada de marca e conteúdo (prosolar-brand-and-content) conectada via servidores MCP ao Canva (projeto mestre e Brand Kit), Google Sheets (pautas, identidade, assets e auditoria) e Google Drive (acervo real de fotos de obras e entregas).',
      'Pipeline padronizado de 18 etapas com validação visual obrigatória em duas camadas (checklist eliminatório de 13 critérios de marca + score estético ponderado com corte mínimo 85/100 sobre a imagem renderizada) e aprovação humana antes da publicação.',
    ],
    stack: [
      'React',
      'TypeScript',
      'TanStack Start',
      'Tailwind CSS',
      'AI Skills',
      'MCP',
      'Canva',
      'Google Sheets',
      'Google Drive',
    ],
    delivery:
      'Dois portais comerciais publicados em produção somados a uma linha de produção contínua de criativos e gestão de marketing automatizada via Skill + MCP.',
    actionLabel: 'Abrir preview da Pró-Solar',
    projectId: 'prosolar-landing',
    repoUrl: 'https://github.com/jpsc17/prosolar-landing',
  },
  {
    id: 'missao-06',
    code: 'MISSÃO 06',
    title: 'Governança & IA · SYNAPSE AI',
    shortTitle: 'Descoberta Explicável & Data Bridge',
    status: 'DESAFIO ATUAL',
    period: '2026 · Hackathon UNAMA',
    objective:
      'Transformar planilhas isoladas (CSV/TSV/XLS/XLSX) sem documentação em relações verificáveis, evitando que hipóteses sejam executadas sem auditoria e decisão humana.',
    architecture: [
      'Frontend React 19 + TypeScript (Vercel) integrado a backend FastAPI + SQLAlchemy 2 + PostgreSQL e webhooks autenticados do n8n 2.43.8 (Railway).',
      'Motor heurístico determinístico pontua chaves candidatas por normalização, interseção, cardinalidade e nulos com evidências concretas, sem LLM opaca.',
      'Governança humana obrigatória: execução pelo Data Bridge fica bloqueada até aprovação do avaliador, protegida por Argon2id, tokens SHA-256 e rate limiting.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'n8n', 'Pandas', 'PostgreSQL'],
    delivery:
      'Plataforma MVP publicada com reconciliação auditável, histórico de execuções e exportação em CSV/JSON.',
    actionLabel: 'Abrir preview ao vivo',
    projectId: 'synapse-ai',
    repoUrl: 'https://github.com/jpsc17/synapse-ai',
  },
];
