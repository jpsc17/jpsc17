import { motion } from 'framer-motion';
import seducLogo from '../assets/institutions/seduc-pa.png';
import unamaLogo from '../assets/institutions/unama.jpg';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCE, PROFILE } from '../data/profile';
import { formatExperienceDuration, UI_COPY } from '../i18n/translations';
import { calculateAge } from '../utils/dateUtils';

export function AboutStack() {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].about;

  const age = calculateAge(
    PROFILE.birthDate.year,
    PROFILE.birthDate.month,
    PROFILE.birthDate.day,
  );
  const internshipDuration = formatExperienceDuration(
    EXPERIENCE.startYear,
    EXPERIENCE.startMonth,
    lang,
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
              {copy.heading}
            </h2>

            <div className="mt-5 max-w-4xl space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p suppressHydrationWarning>
                {`${copy.bioParagraph1Prefix} ${age} ${copy.bioParagraph1Suffix}`}
              </p>
              <p>{copy.bioParagraph2}</p>
            </div>
          </motion.div>

          {/* Experiência Profissional */}
          <motion.div
            id="experiencia"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 transition-colors duration-200 hover:bg-[#131D35]/90 sm:p-7 lg:col-span-6"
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
                    {copy.experience.role}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{copy.experience.label}</p>
                </div>
              </div>
              <span className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300">
                {copy.experience.activeBadge}
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-100">
              {copy.experience.organization}
            </p>
            <p suppressHydrationWarning className="mt-1 font-mono text-xs text-slate-400">
              {`${copy.experience.periodLabel} · ${internshipDuration} · ${copy.experience.location}`}
            </p>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
              {copy.experience.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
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
            className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-6 transition-colors duration-200 hover:bg-[#131D35]/90 sm:p-7 lg:col-span-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-slate-700/80 bg-[#060A14]">
                  <img
                    src={unamaLogo}
                    alt={copy.education.institution}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {copy.education.institution}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{copy.education.label}</p>
                </div>
              </div>
              <span className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300">
                {copy.education.period}
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-100">
              {copy.education.courseLine}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {copy.education.degreeType}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {copy.education.focus.map((topic) => (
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
