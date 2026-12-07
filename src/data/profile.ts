export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  category: 'Dados & IA' | 'Redes' | 'Segurança & Redes';
  url: string;
}

export const PROFILE = {
  name: 'João Paulo Gomes',
  role: 'Estudante de ADS · Estagiário de TI na SEDUC-PA',
  targetRole: 'Desenvolvedor Back-end & Full-Stack',
  birthDate: {
    year: 2005,
    month: 6,
    day: 17,
    formatted: '17/06/2005',
  },
  location: 'Belém, Pará, Brasil',
  email: 'jppsc2005@gmail.com',
  githubUrl: 'https://github.com/jpsc17',
  linkedinUrl: 'https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/',
  bio: [
    'Estudante de Análise e Desenvolvimento de Sistemas na UNAMA e estagiário de TI na SEDUC-PA, atuando diretamente com extração, organização e automação de dados.',
    'Tenho foco em desenvolvimento back-end com Node.js, Express.js e SQLite, além de conhecimentos sólidos em front-end moderno, banco de dados SQL e redes de computadores.',
    'Busco consolidar minha atuação como desenvolvedor Full Stack, criando soluções completas, eficientes e alinhadas às necessidades reais dos usuários.',
  ],
} as const;

export const EXPERIENCE = {
  role: 'Estagiário de TI',
  organization: 'Secretaria Estadual de Educação do Pará (SEDUC-PA)',
  periodLabel: 'jul. de 2025 – o momento',
  startYear: 2025,
  startMonth: 7,
  location: 'Belém, Pará, Brasil',
  highlights: [
    'Desenvolvimento dos sistemas Resultados e Bonificação Escolar (pipeline ETL e portal para 972 escolas nas 12 Regiões de Integração do Pará) e Gestão de Designações (vínculos, desvios de lotação e equipes gestoras nos módulos Escolar, DRE e Sede).',
    'Atuação em estudos técnicos e auditorias estratégicas da rede estadual, incluindo o estudo de complexidade de gestão escolar (2025–2026) e a auditoria de dados do Precatório do FUNDEF.',
    'Automação de rotinas administrativas e integração entre planilhas corporativas e bancos relacionais PostgreSQL na SAGEP.',
  ],
} as const;

export const EDUCATION = {
  institution: 'UNAMA — Universidade da Amazônia',
  course: 'Análise e Desenvolvimento de Sistemas',
  area: 'Tecnologia da Informação',
  period: '2024 – 2027',
  focus: [
    'Desenvolvimento Back-end & Arquitetura Web',
    'Modelagem de Dados & SQL',
    'Redes de Computadores & Segurança',
  ],
} as const;

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'dio-reclame-aqui-dados-ia',
    title: 'Reclame AQUI — Dados e IA',
    issuer: 'DIO',
    issued: 'Emitido em nov. de 2026',
    credentialId: 'NB8RMS1B',
    category: 'Dados & IA',
    url: 'https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/details/certifications/',
  },
  {
    id: 'cisco-network-addressing',
    title: 'Network Addressing and Basic Troubleshooting',
    issuer: 'Cisco',
    issued: 'Emitido em jun. de 2025',
    category: 'Redes',
    url: 'https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/details/certifications/',
  },
  {
    id: 'cisco-network-support-security',
    title: 'Network Support and Security',
    issuer: 'Cisco',
    issued: 'Emitido em jun. de 2025',
    category: 'Segurança & Redes',
    url: 'https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/details/certifications/',
  },
];
