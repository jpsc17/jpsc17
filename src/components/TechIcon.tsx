import { useState } from 'react';
import {
  BarChart3,
  Code2,
  Globe,
  Network,
  Palette,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, { slug: string; color: string }> = {
  'Node.js': { slug: 'nodedotjs', color: '5FA04E' },
  'Express.js': { slug: 'express', color: 'FFFFFF' },
  SQLite: { slug: 'sqlite', color: '38BDF8' },
  Python: { slug: 'python', color: '3776AB' },
  FastAPI: { slug: 'fastapi', color: '009688' },
  Flask: { slug: 'flask', color: 'FFFFFF' },
  'Rust (Axum)': { slug: 'rust', color: 'F97316' },
  Rust: { slug: 'rust', color: 'F97316' },
  'Rust · Axum': { slug: 'rust', color: 'F97316' },
  Axum: { slug: 'rust', color: 'F97316' },
  SQLx: { slug: 'rust', color: 'F97316' },
  NestJS: { slug: 'nestjs', color: 'E0234E' },
  'JWT & NextAuth': { slug: 'jsonwebtokens', color: 'D63AFF' },
  NextAuth: { slug: 'jsonwebtokens', color: 'D63AFF' },
  SQL: { slug: 'postgresql', color: '4169E1' },
  PostgreSQL: { slug: 'postgresql', color: '4169E1' },
  PLpgSQL: { slug: 'postgresql', color: '4169E1' },
  Pandas: { slug: 'pandas', color: 'A78BFA' },
  'Drizzle ORM': { slug: 'drizzle', color: 'C5F74F' },
  SQLAlchemy: { slug: 'sqlalchemy', color: 'EF4444' },
  'Chart.js': { slug: 'chartdotjs', color: 'FF6384' },
  n8n: { slug: 'n8n', color: 'EA4B71' },
  React: { slug: 'react', color: '61DAFB' },
  'React 19': { slug: 'react', color: '61DAFB' },
  TypeScript: { slug: 'typescript', color: '3178C6' },
  JavaScript: { slug: 'javascript', color: 'F7DF1E' },
  'Next.js': { slug: 'nextdotjs', color: 'FFFFFF' },
  'TanStack Start': { slug: 'reactquery', color: 'FF4154' },
  'TanStack Query': { slug: 'reactquery', color: 'FF4154' },
  'Tailwind CSS': { slug: 'tailwindcss', color: '06B6D4' },
  Vite: { slug: 'vite', color: '646CFF' },
  'Radix UI': { slug: 'radixui', color: 'FFFFFF' },
  HTML: { slug: 'html5', color: 'E34F26' },
  HTML5: { slug: 'html5', color: 'E34F26' },
  'HTML5 & CSS3': { slug: 'html5', color: 'E34F26' },
  'Jupyter Notebook': { slug: 'jupyter', color: 'F37626' },
  Docker: { slug: 'docker', color: '2496ED' },
  'Git & GitHub': { slug: 'git', color: 'F05032' },
  GitHub: { slug: 'githubpages', color: 'FFFFFF' },
  'GitHub Pages': { slug: 'githubpages', color: 'FFFFFF' },
  Vercel: { slug: 'vercel', color: 'FFFFFF' },
  Cisco: { slug: 'cisco', color: '1BA0D7' },
  Canva: { slug: 'canva', color: '00C4CC' },
  'Google Sheets': { slug: 'googlesheets', color: '34A853' },
  'Google Drive': { slug: 'googledrive', color: '4285F4' },
};

const FALLBACK_ICON_MAP: Record<string, typeof Code2> = {
  'Power BI': BarChart3,
  'Automação ETL': Workflow,
  'Redes de Computadores': Network,
  'Endereçamento IP': Globe,
  'Segurança de Redes': ShieldCheck,
  CSS3: Palette,
  Zod: ShieldCheck,
  Recharts: BarChart3,
  'AI Skills': Workflow,
  MCP: Network,
  Outras: Code2,
};

export function TechIcon({ name, className = 'h-3.5 w-3.5 shrink-0' }: TechIconProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconConfig = SIMPLE_ICON_MAP[name];

  if (iconConfig && !imgFailed) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${iconConfig.slug}/${iconConfig.color}`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
        className={className}
      />
    );
  }

  const FallbackIcon = FALLBACK_ICON_MAP[name] ?? Code2;
  return <FallbackIcon aria-hidden="true" className={className} />;
}
