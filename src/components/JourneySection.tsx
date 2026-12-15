import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MISSIONS, type MissionItem, type MissionStatus } from '../data/missions';
import { MISSIONS_EN, UI_COPY } from '../i18n/translations';
import { KineticSectionTitle } from './KineticSectionTitle';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcon';

interface JourneySectionProps {
  onPreviewProjectById: (projectId: string) => void;
}

const STATUS_BADGE_CLASS: Record<MissionStatus, string> = {
  CONCLUÍDA: 'bg-[var(--teal-tint)] text-[var(--on-teal-tint)]',
  'EM OPERAÇÃO': 'bg-[var(--teal-tint)] text-[var(--on-teal-tint)]',
  'DESAFIO ATUAL': 'bg-[var(--amber-tint)] text-[var(--on-amber-tint)]',
};

function MissionBriefingContent({
  mission,
  onPreviewProjectById,
}: {
  mission: MissionItem;
  onPreviewProjectById: (projectId: string) => void;
}) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].journey;
  const enData = lang === 'en' ? MISSIONS_EN[mission.id] : undefined;

  const code = enData?.code ?? mission.code;
  const period = enData?.period ?? mission.period;
  const title = enData?.title ?? mission.title;
  const statusLabel = enData?.statusLabel ?? copy.statusLabels[mission.status];
  const objective = enData?.objective ?? mission.objective;
  const architecture = enData?.architecture ?? mission.architecture;
  const delivery = enData?.delivery ?? mission.delivery;
  const actionLabel = enData?.actionLabel ?? mission.actionLabel;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs font-medium text-[var(--accent-primary)] tabular-nums">
            {`${code} · ${period}`}
          </span>
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            {title}
          </h3>
        </div>

        <span
          className={`rounded-[2px] px-2.5 py-0.5 font-mono text-xs font-medium ${STATUS_BADGE_CLASS[mission.status]}`}
        >
          {statusLabel}
        </span>
      </header>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
            {copy.objectiveTitle}
          </span>
          <p className="text-[15px] leading-relaxed text-[var(--ink-primary)] text-pretty">
            {objective}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
            {copy.architectureTitle}
          </span>
          <ul className="space-y-2 border-l-2 border-l-[var(--border-hairline)] pl-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {architecture.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)] uppercase">
            {copy.stackTitle}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {mission.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] px-2.5 py-0.5 font-mono text-xs text-[var(--ink-primary)]"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2.5 border-t border-[var(--border-hairline)] pt-4">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)] uppercase">
              {copy.deliveryTitle}
            </span>
            <p className="text-[15px] leading-relaxed text-[var(--ink-primary)]">{delivery}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        {mission.projectId ? (
          <button
            type="button"
            onClick={() => onPreviewProjectById(mission.projectId!)}
            className="group inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90 cursor-pointer sm:text-sm"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        ) : (
          mission.href && (
            <a
              href={mission.href}
              className="group inline-flex items-center gap-2 rounded-[2px] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--on-accent-primary)] transition-opacity hover:opacity-90 sm:text-sm"
            >
              <span>{actionLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          )
        )}

        {mission.repoUrl && (
          <a
            href={mission.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:underline"
          >
            {`${copy.repoButton} ↗`}
          </a>
        )}
      </div>
    </div>
  );
}

export function JourneySection({ onPreviewProjectById }: JourneySectionProps) {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const copy = UI_COPY[lang].journey;

  const [selectedId, setSelectedId] = useState<string>(MISSIONS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(MISSIONS[0].id);

  const activeMission = MISSIONS.find((m) => m.id === selectedId) ?? MISSIONS[0];

  return (
    <section
      id="jornada"
      className="relative z-10 scroll-mt-20 overflow-x-clip border-t border-[var(--border-hairline)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <KineticSectionTitle text={lang === 'en' ? 'JOURNEY' : 'JORNADA'} direction={1} />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10">
        <ScrollReveal className="flex max-w-2xl flex-col gap-2">
          <span className="font-mono text-xs font-medium tracking-[0.04em] text-[var(--accent-primary)]">
            {lang === 'en' ? '// CHALLENGE JOURNEY' : '// JORNADA DE DESAFIOS'}
          </span>
          <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[36px] text-balance">
            {copy.heading}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)] text-pretty">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        {/* Desktop: Lista editorial à esquerda (barra Teal 2px) + detalhe direto à direita */}
        <ScrollReveal delay={0.07} amount="some" useClip={false} className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
          <div
            role="tablist"
            aria-label={copy.heading}
            className="lg:col-span-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
          >
            {MISSIONS.map((mission) => {
              const isSelected = mission.id === activeMission.id;
              const enData = lang === 'en' ? MISSIONS_EN[mission.id] : undefined;
              const period = enData?.period ?? mission.period;

              return (
                <button
                  key={mission.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mission.id)}
                  className={`relative flex w-full flex-col gap-1 py-4 pl-4 pr-2 text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--bg-surface-low)]'
                      : 'hover:bg-[var(--bg-surface-container)]/60'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={prefersReduced ? undefined : 'journey-active-rail'}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-0 left-0 w-[2px] bg-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold tracking-[-0.01em] text-[var(--ink-primary)]">
                      {enData?.title ?? mission.title}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-xs tabular-nums ${
                        isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {period}
                    </span>
                  </div>
                  <span className="text-[13px] text-[var(--ink-secondary)]">
                    {enData?.shortTitle ?? mission.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t-2 border-t-[var(--accent-primary)] pt-6 lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMission.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <MissionBriefingContent
                  mission={activeMission}
                  onPreviewProjectById={onPreviewProjectById}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>

        {/* Mobile: Acordeão editorial em hairline */}
        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:hidden">
          {MISSIONS.map((mission) => {
            const isOpen = mobileOpenId === mission.id;
            const panelId = `mission-panel-${mission.id}`;
            const enData = lang === 'en' ? MISSIONS_EN[mission.id] : undefined;

            return (
              <div key={mission.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpenId(isOpen ? null : mission.id)}
                  className={`flex w-full items-center justify-between gap-3 border-l-2 py-4 pl-3 pr-1 text-left transition-colors cursor-pointer ${
                    isOpen ? 'border-l-[var(--accent-primary)]' : 'border-l-transparent'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--accent-primary)] tabular-nums">
                      <span>{enData?.code ?? mission.code}</span>
                      <span>·</span>
                      <span>{enData?.period ?? mission.period}</span>
                    </div>
                    <p className="mt-0.5 font-display text-base font-bold text-[var(--ink-primary)]">
                      {enData?.title ?? mission.title}
                    </p>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--ink-secondary)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--accent-primary)]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden border-t border-[var(--border-hairline)] py-5 pl-3"
                    >
                      <MissionBriefingContent
                        mission={mission}
                        onPreviewProjectById={onPreviewProjectById}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
