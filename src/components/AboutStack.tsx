import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import seducLogo from '../assets/institutions/seduc-pa.png';
import unamaLogo from '../assets/institutions/unama.jpg';
import { EDUCATION, EXPERIENCE, PROFILE } from '../data/profile';
import { resolvePublicAsset } from '../utils/assetUrl';
import { calculateAge, formatDurationSince } from '../utils/dateUtils';

export function AboutStack() {
  const [photoFailed, setPhotoFailed] = useState(false);

  const age = calculateAge(
    PROFILE.birthDate.year,
    PROFILE.birthDate.month,
    PROFILE.birthDate.day,
  );
  const internshipDuration = formatDurationSince(
    EXPERIENCE.startYear,
    EXPERIENCE.startMonth,
  );

  return (
    <section
      id="sobre"
      className="relative z-10 scroll-mt-24 border-t border-slate-800/80 bg-[#080E1C]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-flow-dense grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sobre */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-7 sm:p-9 lg:col-span-12"
          >
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sobre
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-start">
                <div className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-slate-700/80 bg-[#060A14] sm:h-36 sm:w-36">
                  {!photoFailed ? (
                    <img
                      src={resolvePublicAsset('/foto-perfil.webp')}
                      alt={PROFILE.name}
                      loading="lazy"
                      decoding="async"
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      aria-label={PROFILE.name}
                      className="flex h-full w-full items-center justify-center bg-[#060A14] font-display text-3xl font-bold tracking-tight text-[#00E599]"
                    >
                      JP
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-[#00E599]" />
                    <span>{`${age} anos (${PROFILE.birthDate.formatted})`}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-[#00E599]" />
                    <span>Belém, PA</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060A14] px-3 py-1.5 font-mono text-xs text-slate-200">
                    <img
                      src={seducLogo}
                      alt="SEDUC-PA"
                      loading="lazy"
                      decoding="async"
                      className="h-4 w-4 rounded-sm bg-white object-contain p-0.5"
                    />
                    <span>Estagiário TI · SEDUC-PA</span>
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-7">
                <p>
                  {`Tenho ${age} anos, moro em Belém (PA) e curso Análise e Desenvolvimento de Sistemas na UNAMA. Hoje atuo como estagiário de TI na SAGEP/SEDUC-PA, lidando direto com bases educacionais, auditoria de planilhas, scripts em Python e sistemas internos para a rede estadual.`}
                </p>
                <p>
                  Fora do estágio, desenvolvo aplicações completas do banco de dados à interface
                  — de plataformas de delivery com impressão automática de pedidos a painéis
                  públicos com indicadores de quase mil escolas. Meu foco principal está em
                  back-end com Node.js, Python e PostgreSQL, evoluindo continuamente em
                  arquitetura Full-Stack.
                </p>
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
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700/80 bg-white p-1.5">
                  <img
                    src={seducLogo}
                    alt="SEDUC-PA"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {EXPERIENCE.role}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">Experiência</p>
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
              {`${EXPERIENCE.periodLabel} · ${internshipDuration} · ${EXPERIENCE.location}`}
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
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-emerald-500/35 bg-[#060A14]">
                  <img
                    src={unamaLogo}
                    alt="UNAMA — Universidade da Amazônia"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {EDUCATION.institution}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">Formação</p>
                </div>
              </div>
              <span className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300">
                {EDUCATION.period}
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-100">
              {`${EDUCATION.course} · ${EDUCATION.area}`}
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
        </div>
      </div>
    </section>
  );
}
