export type DioCertArea =
  | 'Dados, IA e Excel'
  | 'Node.js e Mobile'
  | 'Python, Java e Fundamentos';

export interface DioCertificate {
  title: string;
  date: string;
  area: DioCertArea;
  issuer: 'DIO';
}

export const DIO_CERT_AREAS: readonly DioCertArea[] = [
  'Dados, IA e Excel',
  'Node.js e Mobile',
  'Python, Java e Fundamentos',
] as const;

export const DIO_CERTIFICATES: DioCertificate[] = [
  // Dados, IA e Excel (29)
  {
    title: 'Reclame AQUI - Dados e IA na Prática',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Criando uma Dashboard da Porsche com Agentes de IA',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Utilizando Inteligência Artificial e Excel para Análises de Indicadores',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Criando Agentes de Tratamento de Dados',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Introdução a AI Reports',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Introdução a Inteligência Artificial para o Dia a Dia',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Aplicações Práticas da Inteligência Artificial',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Introdução à Engenharia de Prompts',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Fundamentos da IA Moderna: Machine Learning, LLMs, IA Generativa e Agentes',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Criando um Dashboard de Vendas do Xbox com Excel',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Como Criar Análises e Dashboards com Excel',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Analisando Bases de Dados com Excel e Copilot',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Criando um Processo de ETL com Excel e Power Query',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Utilizando Microsoft Copilot para escrever consultas SQL',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Live de abertura a Experiência Análise de Dados com IA',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Introdução a Excel e Análise de Dados',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Trabalhando com Microsoft Copilot',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Introdução a Dashboards',
    date: '19/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Criando Um Organizador de Declaração de Imposto de Renda',
    date: '18/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Fórmulas Aplicadas no Excel',
    date: '18/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Fórmulas de Data e Hora no Excel',
    date: '18/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Fórmulas de Busca e Texto no Excel',
    date: '18/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Fórmulas Matemáticas no Excel',
    date: '18/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Criando uma Ferramenta de Controle de Investimentos com Excel',
    date: '18/11/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Formatações Condicionais e Validações de Dados no Excel',
    date: '30/09/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Como Trabalhar com Tabelas Dinâmicas no Excel',
    date: '30/09/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Como Criar e Trabalhar com Tabelas no Excel',
    date: '30/09/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Introdução ao Excel 365',
    date: '18/09/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },
  {
    title: 'Boas vindas ao Bootcamp Reclame Aqui - Dados e IA na Prática',
    date: '18/09/2026',
    area: 'Dados, IA e Excel',
    issuer: 'DIO',
  },

  // Node.js e Mobile (15)
  {
    title: 'Gerenciando Variáveis de Ambientes com NPM',
    date: '15/08/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'NPM Scripts em Node.js',
    date: '09/08/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Gerenciando Pacotes com Node',
    date: '09/08/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Fundamentos de Programação com Node',
    date: '14/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Live de Lançamento: Bootcamp meutudo - Mobile Developer',
    date: '14/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Carrinho de Compras da Shopee com Node.js',
    date: '14/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Trabalhando com Node Modules',
    date: '14/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Modularização com EcmaScript Modules',
    date: '10/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Modularização de Projetos Node.js com CommonJS',
    date: '10/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Simulador de Corridas do Mario Kart com Node.js',
    date: '03/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Inicializando Projetos Node.js',
    date: '02/07/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Instalando Ambiente de Desenvolvimento Node.js',
    date: '30/06/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Introdução ao Node.js',
    date: '27/06/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Desenvolvimento Mobile com a meutudo',
    date: '27/06/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },
  {
    title: 'Bem-Vindo ao Mundo do Node.js',
    date: '27/06/2025',
    area: 'Node.js e Mobile',
    issuer: 'DIO',
  },

  // Python, Java e Fundamentos (5)
  {
    title: 'Introdução ao Luizalabs - Back-end com Python - 2º Edição',
    date: '04/03/2026',
    area: 'Python, Java e Fundamentos',
    issuer: 'DIO',
  },
  {
    title: 'Ambiente de Desenvolvimento e Primeiros Passos com Python',
    date: '04/03/2026',
    area: 'Python, Java e Fundamentos',
    issuer: 'DIO',
  },
  {
    title: 'Versionamento de Código com Git e GitHub',
    date: '25/03/2025',
    area: 'Python, Java e Fundamentos',
    issuer: 'DIO',
  },
  {
    title: 'Desafios de Projetos: Crie Um Portfólio Vencedor',
    date: '17/03/2025',
    area: 'Python, Java e Fundamentos',
    issuer: 'DIO',
  },
  {
    title: 'Introdução ao Java Cloud Native com o Bradesco',
    date: '11/03/2025',
    area: 'Python, Java e Fundamentos',
    issuer: 'DIO',
  },
];
