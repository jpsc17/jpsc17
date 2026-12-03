import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  Check,
  Copy,
  Database,
  ExternalLink,
  GraduationCap,
  Layout,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { CERTIFICATES, EDUCATION, EXPERIENCE, PROFILE } from '../data/profile';
import { calculateAge, formatDurationSince } from '../utils/dateUtils';
import { DioCertificatesCatalog } from './DioCertificatesCatalog';

const SKILL_AREAS = [
  {
    title: 'Back-end & APIs',
    description: 'Construção de APIs REST, regras de negócio, autenticação e persistência.',
    icon: Server,
    items: [
      'Node.js',
      'Express.js',
      'SQLite',
      'Python',
      'FastAPI',
      'Flask',
      'Rust (Axum)',
      'NestJS',
      'JWT & NextAuth',
    ],
  },
  {
    title: 'Dados, SQL & Automação',
    description: 'Extração, limpeza, auditoria de bases e painéis orientados a decisão.',
    icon: Database,
    items: [
      'SQL',
      'PostgreSQL',
      'PLpgSQL',
      'Pandas',
      'Drizzle ORM',
      'SQLAlchemy',
      'Chart.js',
      'Power BI',
      'Automação ETL',
    ],
  },
  {
    title: 'Front-end & UI',
    description: 'Interfaces responsivas, acessíveis e componentizadas.',
    icon: Layout,
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'TanStack Start',
      'Tailwind CSS',
      'Vite',
      'Radix UI',
      'HTML5 & CSS3',
    ],
  },
  {
    title: 'Redes, Infra & Entrega',
    description: 'Fundamentos de redes, segurança operacional e deploy em nuvem.',
    icon: Network,
    items: [
      'Redes de Computadores',
      'Endereçamento IP',
      'Segurança de Redes',
      'Docker',
      'Git & GitHub',
      'Vercel',
      'GitHub Pages',
    ],
  },
];

function getCertificateIcon(category: (typeof CERTIFICATES)[number]['category']) {
  if (category === 'Dados & IA') return Database;
  if (category === 'Segurança & Redes') return ShieldCheck;
  return Network;
}

export function AboutStack() {
  const [copied, setCopied] = useState(false);

  const age = calculateAge(
    PROFILE.birthDate.year,
    PROFILE.birthDate.month,
    PROFILE.birthDate.day,
  );
  const internshipDuration = formatDurationSince(
    EXPERIENCE.startYear,
    EXPERIENCE.startMonth,
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="sobre"
      className="relative z-10 border-t border-slate-800/80 bg-[#080E1C]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-flow-dense grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sobre Mim */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-7 sm:p-9 lg:col-span-7"
          >
            <span className="font-mono text-xs font-semibold tracking-widest text-[#00E599] uppercase">
              Sobre Mim
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {PROFILE.name} — Back-end, Dados &amp; Full-Stack
            </h2>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-slate-200">
                <Calendar className="h-3.5 w-3.5 text-[#00E599]" />
                <span>
                  {age} anos ({PROFILE.birthDate.formatted})
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-[#00E599]" />
                <span>{PROFILE.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-slate-200">
                <Briefcase className="h-3.5 w-3.5 text-[#00E599]" />
                <span>Estagiário TI · SEDUC-PA</span>
              </span>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-6 rounded-xl border border-slate-800 bg-[#060A14]/80 p-4 text-sm italic text-slate-300">
              “{PROFILE.quote}”
            </blockquote>
          </motion.div>

          {/* Contato & LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#00E599]/25 bg-gradient-to-br from-[#0D1425] via-[#0B1622] to-[#081A18] p-7 sm:p-9 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#00E599]/10 blur-2xl"
            />

            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00E599]/30 bg-[#00E599]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#00E599]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E599] animate-pulse" />
                <span>Disponível para oportunidades Full-Stack</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                Conecte-se comigo
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Acompanhe minha trajetória profissional no LinkedIn ou entre em contato direto
                por e-mail para projetos, estágios e vagas em desenvolvimento.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center justify-between rounded-xl border border-slate-700/80 bg-[#060A14]/90 px-4 py-3 text-left transition-all hover:border-[#00E599]/50 cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Copiar e-mail direto
                  </span>
                  <span className="block truncate font-mono text-xs font-medium text-slate-100 sm:text-sm">
                    {PROFILE.email}
                  </span>
                </div>
                <span className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00E599]/15 text-[#00E599]">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </span>
              </button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-500/35 bg-sky-500/15 px-4 py-3 text-xs font-bold text-sky-300 transition-colors hover:bg-sky-500/25"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00E599] px-4 py-3 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#19F0A6]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Enviar e-mail</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Experiência Profissional */}
          <motion.div
            id="experiencia"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 sm:p-7 lg:col-span-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#00E599]/10 text-[#00E599]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-[#00E599] uppercase">
                    Experiência Profissional
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {EXPERIENCE.role}
                  </h3>
                </div>
              </div>
              <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                Ativo
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-100">
              {EXPERIENCE.organization}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {EXPERIENCE.periodLabel} · {internshipDuration} · {EXPERIENCE.location}
            </p>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
              {EXPERIENCE.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E599]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Formação Acadêmica */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 sm:p-7 lg:col-span-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-400 uppercase">
                    Formação Acadêmica
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {EDUCATION.institution}
                  </h3>
                </div>
              </div>
              <span className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300">
                {EDUCATION.period}
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-100">
              {EDUCATION.course} · {EDUCATION.area}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              Ensino Superior Tecnólogo
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {EDUCATION.focus.map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-slate-700/70 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {topic}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Licenças e Certificados */}
          <div id="certificados" className="lg:col-span-12">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3 pt-2">
              <div>
                <span className="font-mono text-xs font-semibold tracking-widest text-[#00E599] uppercase">
                  Credenciais Verificadas
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Licenças e Certificados
                </h3>
              </div>
              <a
                href={`${PROFILE.linkedinUrl}details/certifications/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:text-[#00E599]"
              >
                <Award className="h-4 w-4 text-[#00E599]" />
                <span>Ver credenciais no LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {CERTIFICATES.map((cert, index) => {
                const CertIcon = getCertificateIcon(cert.category);
                return (
                  <motion.article
                    key={cert.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-5 transition-colors hover:border-[#00E599]/35"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#00E599]/10 text-[#00E599]">
                          <CertIcon className="h-4 w-4" />
                        </span>
                        <span className="rounded-md border border-slate-700/70 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-200">
                          {cert.issuer}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-base font-bold text-white transition-colors group-hover:text-[#00E599]">
                        {cert.title}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-slate-400">{cert.issued}</p>

                      {cert.credentialId && (
                        <p className="mt-2 font-mono text-[11px] text-slate-300">
                          Credencial: <span className="text-[#00E599]">{cert.credentialId}</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-slate-400">
                        {cert.category}
                      </span>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#00E599] transition-colors hover:text-[#6EE7B7]"
                      >
                        <span>Ver credencial</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <DioCertificatesCatalog />
          </div>

          {/* Competências & Habilidades (4 x 3 cols = 12 cols) */}
          <div className="lg:col-span-12 pt-2">
            <div className="mb-4">
              <span className="font-mono text-xs font-semibold tracking-widest text-[#00E599] uppercase">
                Stack &amp; Competências
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                Habilidades Técnicas
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_AREAS.map((area, index) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className="group rounded-2xl border border-slate-800/90 bg-[#0D1425]/85 p-5 transition-colors duration-200 hover:border-[#00E599]/35"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E599]/25 bg-[#00E599]/10 text-[#00E599] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="font-display text-sm font-bold text-white">
                        {area.title}
                      </h4>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                      {area.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {area.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-slate-700/60 bg-slate-900/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
