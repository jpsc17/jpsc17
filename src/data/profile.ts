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
  email: 'Jppsc2005@gmail.com',
  githubUrl: 'https://github.com/jpsc17',
  linkedinUrl: 'https://www.linkedin.com/in/jo%C3%A3o-paulo-gomes-03036a308/',
  bio: [
    'Estudante de Análise e Desenvolvimento de Sistemas na UNAMA e estagiário de TI na SEDUC-PA, atuando diretamente com extração, organização e automação de dados.',
    'Tenho foco em desenvolvimento back-end com Node.js, Express.js e SQLite, além de conhecimentos sólidos em front-end moderno, banco de dados SQL e redes de computadores.',
    'Busco consolidar minha atuação como desenvolvedor Full Stack, criando soluções completas, eficientes e alinhadas às necessidades reais dos usuários.',
  ],
  quote:
    'Excelência em engenharia não é sobre escrever mais código — é sobre resolver os problemas certos, da forma certa, no momento certo.',
} as const;

export const EXPERIENCE = {
  role: 'Estagiário de TI',
  organization: 'Secretaria Estadual de Educação do Pará (SEDUC-PA)',
  periodLabel: 'jul. de 2025 – o momento',
  startYear: 2025,
  startMonth: 7,
  location: 'Belém, Pará, Brasil',
  highlights: [
    'Extração, organização, auditoria e automação de bases de dados educacionais e financeiras.',
    'Desenvolvimento de sistemas internos, pipelines em Python/SQL e painéis gerenciais GovTech na SAGEP.',
    'Suporte à integração entre planilhas, bancos relacionais e aplicações web para tomada de decisão.',
  ],
} as const;

export const EDUCATION = {
  institution: 'UNAMA — Universidade da Amazônia',
  course: 'Análise e Desenvolvimento de Sistemas',
  area: 'Tecnologia da Informação',
  period: '2024 – 2026',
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
