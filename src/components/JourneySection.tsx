import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Github,
  MonitorPlay,
  Radio,
  Target,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MISSIONS, type MissionItem, type MissionStatus } from '../data/missions';
import { MISSIONS_EN, UI_COPY } from '../i18n/translations';
import { TechIcon } from './TechIcon';

interface JourneySectionProps {
  onPreviewProjectById: (projectId: string) => void;
}

const STATUS_STYLE: Record<
  MissionStatus,
  {
    badge: string;
    dot: string;
    icon: typeof CheckCircle2;
  }
> = {
  CONCLUÍDA: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
    icon: CheckCircle2,
  },
  'EM OPERAÇÃO': {
    badge: 'border-[#2DD4BF]/35 bg-[#2DD4BF]/10 text-[#2DD4BF]',
    dot: 'bg-[#2DD4BF]',
    icon: Radio,
  },
  'DESAFIO ATUAL': {
    badge: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300',
    dot: 'bg-cyan-400',
    icon: Target,
  },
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

  const statusStyle = STATUS_STYLE[mission.status];
  const StatusIcon = statusStyle.icon;

  const code = enData?.code ?? mission.code;
  const period = enData?.period ?? mission.period;
  const title = enData?.title ?? mission.title;
  const statusLabel = enData?.statusLabel ?? copy.statusLabels[mission.status];
  const objective = enData?.objective ?? mission.objective;
  const architecture = enData?.architecture ?? mission.architecture;
  const delivery = enData?.delivery ?? mission.delivery;
  const actionLabel = enData?.actionLabel ?? mission.actionLabel;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-5">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#2DD4BF] uppercase">
            {`${code} · ${period}`}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            {title}
          </h3>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase ${statusStyle.badge}`}
        >
          <StatusIcon className="h-3.5 w-3.5" />
          <span>{statusLabel}</span>
        </span>
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
          {copy.objectiveTitle}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
          {objective}
        </p>
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
          {copy.architectureTitle}
        </h4>
        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
          {architecture.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
          {copy.stackTitle}
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {mission.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-[#060A14] px-2.5 py-1 font-mono text-xs font-medium text-slate-200"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#060A14]/80 p-4">
        <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          {copy.deliveryTitle}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{delivery}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        {mission.projectId ? (
          <button
            type="button"
            onClick={() => onPreviewProjectById(mission.projectId!)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2DD4BF] px-5 py-2.5 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#5EEAD4] cursor-pointer sm:text-sm"
          >
            <MonitorPlay className="h-4 w-4" />
            <span>{actionLabel}</span>
          </button>
        ) : (
          mission.href && (
            <a
              href={mission.href}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2DD4BF] px-5 py-2.5 text-xs font-bold text-[#04120C] transition-colors hover:bg-[#5EEAD4] sm:text-sm"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          )
        )}

        {mission.repoUrl && (
          <a
            href={mission.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#060A14] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white sm:text-sm"
          >
            <Github className="h-4 w-4 text-slate-400" />
            <span>{copy.repoButton}</span>
          </a>
        )}
      </div>
    </div>
  );
}

export function JourneySection({ onPreviewProjectById }: JourneySectionProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].journey;

  const [selectedId, setSelectedId] = useState<string>(MISSIONS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(MISSIONS[0].id);

  const activeMission = MISSIONS.find((m) => m.id === selectedId) ?? MISSIONS[0];

  return (
    <section
      id="jornada"
      className="relative z-10 scroll-mt-24 border-t border-slate-800/80 bg-[#060A14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Desktop: Master-Detail (5 cols track + 7 cols briefing) */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="relative space-y-3 lg:col-span-5" role="tablist" aria-label={copy.heading}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-7 left-6 top-7 w-px bg-slate-800"
            />

            {MISSIONS.map((mission) => {
              const isSelected = mission.id === activeMission.id;
              const statusStyle = STATUS_STYLE[mission.status];
              const enData = lang === 'en' ? MISSIONS_EN[mission.id] : undefined;

              return (
                <button
                  key={mission.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mission.id)}
                  className={`relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#2DD4BF]/50 bg-[#111A2C]'
                      : 'border-slate-800/80 bg-[#0D1425]/60 hover:border-slate-700 hover:bg-[#111A2C]/80'
                  }`}
                >
                  <span
                    className={`relative z-10 mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-[#2DD4BF] bg-[#0B1220]'
                        : 'border-slate-600 bg-[#060A14]'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${statusStyle.dot}`} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-wider ${
                          isSelected ? 'text-[#2DD4BF]' : 'text-slate-400'
                        }`}
                      >
                        {enData?.code ?? mission.code}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${statusStyle.badge}`}
                      >
                        {enData?.statusLabel ?? copy.statusLabels[mission.status]}
                      </span>
                    </div>

                    <p className="mt-1 font-display text-base font-bold text-white">
                      {enData?.title ?? mission.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {enData?.shortTitle ?? mission.shortTitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0D1425]/90 p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMission.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <MissionBriefingContent
                    mission={activeMission}
                    onPreviewProjectById={onPreviewProjectById}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile: Acordeão vertical */}
        <div className="mt-8 space-y-3 lg:hidden">
          {MISSIONS.map((mission) => {
            const isOpen = mobileOpenId === mission.id;
            const statusStyle = STATUS_STYLE[mission.status];
            const panelId = `mission-panel-${mission.id}`;
            const enData = lang === 'en' ? MISSIONS_EN[mission.id] : undefined;

            return (
              <div
                key={mission.id}
                className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1425]/90"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpenId(isOpen ? null : mission.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#2DD4BF]">
                        {enData?.code ?? mission.code}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${statusStyle.badge}`}
                      >
                        {enData?.statusLabel ?? copy.statusLabels[mission.status]}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      {enData?.title ?? mission.title}
                    </p>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#2DD4BF]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-slate-800/80 px-4 pb-5 pt-4"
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
